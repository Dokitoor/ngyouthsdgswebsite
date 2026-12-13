import { useEffect, useMemo, useRef, useState } from 'react';
import { MapPin, Users } from 'lucide-react';
import { NIGERIA_STATES, type StateCoordinator } from '../content/data';
import { useRouter } from '../lib/router';

interface GeoFeature {
  type: string;
  properties: {
    id?: string;
    name?: string;
  };
  geometry: {
    type: 'Polygon' | 'MultiPolygon';
    coordinates: number[][][] | number[][][][];
  };
}

interface GeoCollection {
  type: string;
  features: GeoFeature[];
}

function normalizeStateName(name: string): string {
  const lower = name.toLowerCase().trim();
  if (lower.includes('abuja') || lower.includes('federal capital') || lower === 'fct') {
    return 'fct';
  }
  return lower.replace(/\s+/g, '-');
}

function projectRings(
  rings: number[][][],
  minLng: number,
  maxLng: number,
  minLat: number,
  maxLat: number,
  width: number,
  height: number,
  padding: number
): string {
  const scaleX = (width - padding * 2) / (maxLng - minLng);
  const scaleY = (height - padding * 2) / (maxLat - minLat);
  const scale = Math.min(scaleX, scaleY);
  const offsetX = (width - (maxLng - minLng) * scale) / 2;
  const offsetY = (height - (maxLat - minLat) * scale) / 2;

  return rings
    .map((ring) =>
      ring
        .map(([lng, lat], idx) => {
          const x = offsetX + (lng - minLng) * scale;
          const y = offsetY + (maxLat - lat) * scale;
          return `${idx === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
        })
        .join(' ') + ' Z'
    )
    .join(' ');
}

export function NigeriaMap() {
  const { navigate } = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const [geoData, setGeoData] = useState<GeoCollection | null>(null);
  const [selectedState, setSelectedState] = useState<StateCoordinator>(
    () => NIGERIA_STATES.find((s) => s.id === 'fct') ?? NIGERIA_STATES[0]
  );
  const [hoveredState, setHoveredState] = useState<StateCoordinator | null>(null);
  const [tooltipPos, setTooltipPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  useEffect(() => {
    let active = true;
    fetch('/data/ng.json')
      .then((res) => res.json())
      .then((data: GeoCollection) => {
        if (active) setGeoData(data);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const projectedStates = useMemo(() => {
    if (!geoData?.features?.length) return [];

    let minLng = Infinity;
    let maxLng = -Infinity;
    let minLat = Infinity;
    let maxLat = -Infinity;

    const scanRing = (ring: number[][]) => {
      for (const [lng, lat] of ring) {
        if (lng < minLng) minLng = lng;
        if (lng > maxLng) maxLng = lng;
        if (lat < minLat) minLat = lat;
        if (lat > maxLat) maxLat = lat;
      }
    };

    for (const f of geoData.features) {
      if (f.geometry.type === 'Polygon') {
        (f.geometry.coordinates as number[][][]).forEach(scanRing);
      } else if (f.geometry.type === 'MultiPolygon') {
        (f.geometry.coordinates as number[][][][]).forEach((poly) => poly.forEach(scanRing));
      }
    }

    const width = 600;
    const height = 500;
    const padding = 16;

    return geoData.features.map((f) => {
      const rawName = f.properties?.name || '';
      const id = normalizeStateName(rawName);
      const d =
        f.geometry.type === 'Polygon'
          ? projectRings(
              f.geometry.coordinates as number[][][],
              minLng,
              maxLng,
              minLat,
              maxLat,
              width,
              height,
              padding
            )
          : (f.geometry.coordinates as number[][][][])
              .map((poly) =>
                projectRings(poly, minLng, maxLng, minLat, maxLat, width, height, padding)
              )
              .join(' ');

      return { id, name: rawName, d };
    });
  }, [geoData]);

  const findState = (id: string, rawName?: string): StateCoordinator | undefined =>
    NIGERIA_STATES.find((s) => s.id === id) ||
    NIGERIA_STATES.find((s) => s.name.toLowerCase() === (rawName || '').toLowerCase());

  const handleMouseMove = (e: React.MouseEvent<SVGPathElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setTooltipPos({
      x: e.clientX - rect.left + 14,
      y: e.clientY - rect.top - 12,
    });
  };

  return (
    <div className="w-full">
      {/* Top Search / Select Bar */}
      <div className="mx-auto flex max-w-md overflow-hidden rounded-xl bg-white shadow-sm">
        <select
          aria-label="Select your state"
          value={selectedState.id}
          onChange={(e) => {
            const found = findState(e.target.value);
            if (found) setSelectedState(found);
          }}
          className="flex-1 bg-transparent px-4 py-3 text-sm font-medium text-gray-800 focus:outline-none"
        >
          {NIGERIA_STATES.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={() => navigate('/get-involved#young-people')}
          className="bg-[#1B6B3A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#14532D]"
        >
          Join State
        </button>
      </div>

      {/* Borderless GeoJSON Map of Nigeria with Floating Hover Tooltip */}
      <div ref={containerRef} className="relative mt-8 flex justify-center">
        {projectedStates.length > 0 ? (
          <svg
            viewBox="0 0 600 500"
            className="h-auto w-full max-w-[520px]"
            role="img"
            aria-label="Interactive GeoJSON map of Nigeria's 36 states and FCT"
            onMouseLeave={() => setHoveredState(null)}
          >
            {projectedStates.map((st) => {
              const isSelected = selectedState.id === st.id;
              const isHovered = hoveredState?.id === st.id;
              return (
                <path
                  key={st.id + st.name}
                  d={st.d}
                  fill={isHovered ? '#1B6B3A' : isSelected ? '#22A84B' : '#E5E7EB'}
                  stroke="#F6F8F3"
                  strokeWidth={isHovered || isSelected ? 1.5 : 1}
                  onMouseEnter={(e) => {
                    const found = findState(st.id, st.name);
                    if (found) {
                      setHoveredState(found);
                      handleMouseMove(e);
                    }
                  }}
                  onMouseMove={handleMouseMove}
                  onClick={() => {
                    const found = findState(st.id, st.name);
                    if (found) setSelectedState(found);
                  }}
                  className="cursor-pointer transition-colors duration-100"
                />
              );
            })}
          </svg>
        ) : (
          <div className="flex h-64 items-center justify-center text-sm text-gray-500">
            Loading Nigeria map…
          </div>
        )}

        {/* Floating Cursor Tooltip */}
        {hoveredState && (
          <div
            className="pointer-events-none absolute z-30 w-60 rounded-xl border border-gray-100 bg-white p-3.5 shadow-lg"
            style={{
              left: `${tooltipPos.x}px`,
              top: `${tooltipPos.y}px`,
            }}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#1B6B3A]" />
                <span className="font-display text-sm font-bold uppercase tracking-wide text-[#1B6B3A]">
                  {hoveredState.name}
                </span>
              </div>
              <span className="rounded-full bg-[#F0F7F2] px-2 py-0.5 text-[10px] font-semibold text-[#1B6B3A]">
                {hoveredState.zone}
              </span>
            </div>
            <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-gray-800">
              <Users className="h-3.5 w-3.5 shrink-0 text-gray-400" />
              {hoveredState.coordinator}
            </p>
            <p className="mt-0.5 text-[11px] text-gray-500">{hoveredState.email}</p>
          </div>
        )}
      </div>
    </div>
  );
}
