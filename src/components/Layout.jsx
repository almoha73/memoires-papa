import { Outlet } from 'react-router-dom';
import Header from './Header';

export default function Layout() {
  return (
    <div className="min-h-screen text-color-2">
      <Header />
      <main>
        <Outlet />
      </main>
      <footer className="text-center py-10 text-sm font-typewriter text-color-2/60">
        Mémoires de famille · transcription &amp; souvenirs
      </footer>
    </div>
  );
}
