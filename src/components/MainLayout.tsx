import { Outlet } from 'react-router-dom';
import Navigation from './Navigation';
import Footer from './Footer';

const MainLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navigation />
      <main className="flex-grow bg-background">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
