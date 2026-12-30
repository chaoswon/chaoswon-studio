import { Portal } from './pages/Portal';
import { Suji } from './pages/Suji';

function isSujiPath(pathname: string): boolean {
  return pathname.replace(/\/+$/, '') === '/suji';
}

export default function App() {
  return isSujiPath(window.location.pathname) ? <Suji /> : <Portal />;
}
