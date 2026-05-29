import { Navigate, Route, Routes } from 'react-router-dom';
import { HomePage } from './pages/home';
import { HomeVariation } from './pages/HomeVariation';
import { HomeInvestment } from './pages/HomeInvestment';
import { HomeEdgeEmpty } from './pages/HomeEdgeEmpty';
import { HomeEdgeNegative } from './pages/HomeEdgeNegative';
import { HomeEdgeLoading } from './pages/HomeEdgeLoading';

export function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/home" replace />} />
      <Route path="/home" element={<HomePage />} />
      <Route path="/home-variation" element={<HomeVariation />} />
      <Route path="/home-investment" element={<HomeInvestment />} />
      <Route path="/home-edge-empty" element={<HomeEdgeEmpty />} />
      <Route path="/home-edge-negative" element={<HomeEdgeNegative />} />
      <Route path="/home-edge-loading" element={<HomeEdgeLoading />} />
    </Routes>
  );
}
