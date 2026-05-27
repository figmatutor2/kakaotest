import { Navigate, Route, Routes } from 'react-router-dom';
import { HomePage } from './pages/home';
import { HomeVariation } from './pages/HomeVariation';

export function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/home" replace />} />
      <Route path="/home" element={<HomePage />} />
      <Route path="/home-variation" element={<HomeVariation />} />
    </Routes>
  );
}
