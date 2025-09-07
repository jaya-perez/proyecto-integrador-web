import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from '../pages/Loging';
import Home from '../pages/Home';
import Resumen from '../pages/Resumen';

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/resumen" element={<Resumen />} />
      </Routes>
    </BrowserRouter>
  );
}
