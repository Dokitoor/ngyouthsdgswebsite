import { RouterProvider, useRouter } from './lib/router';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { WhatWeDoPage } from './pages/WhatWeDoPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { GetInvolvedPage } from './pages/GetInvolvedPage';

function AppShell() {
  const { path } = useRouter();

  const renderPage = () => {
    switch (path) {
      case '/about':
        return <AboutPage />;
      case '/what-we-do':
        return <WhatWeDoPage />;
      case '/resources':
        return <ResourcesPage />;
      case '/get-involved':
        return <GetInvolvedPage />;
      case '/':
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-gray-900">
      <Navbar />
      <main className="flex-1">{renderPage()}</main>
      <Footer />
    </div>
  );
}

export function App() {
  return (
    <RouterProvider>
      <AppShell />
    </RouterProvider>
  );
}

export default App;
