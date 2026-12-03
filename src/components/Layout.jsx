import { Outlet } from 'react-router-dom';
import Header from './Header';
import BackToTop from './BackToTop';

export default function Layout() {
  return (
    <div className="min-h-screen text-color-2">
      <Header />
      <main>
        <Outlet />
      </main>
      <footer className="text-center py-10 text-sm font-typewriter text-color-2/75">
        Mémoires de famille · transcription &amp; souvenirs
      </footer>
      <BackToTop />
    </div>
  );
}
