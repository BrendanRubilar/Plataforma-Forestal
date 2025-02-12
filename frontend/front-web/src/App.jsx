import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AppNavbar from './core/components/NavBar_Footer/navbar.jsx';
import Home from './Views/Home/Home.jsx';
import Login from './Views/UserMenu/Login.jsx';
import TestBackend from './Views/Testing/TestBackend.jsx';
import AboutUs from './Views/FooterPages/AboutUs.jsx';
import Terms from './Views/FooterPages/Terms.jsx';
import Register from './Views/UserMenu/Register.jsx';
import UserMenu from './Views/UserMenu/UserMenu.jsx';
import PasswordRecoveryPage from './Views/UserMenu/PasswordRecovery.jsx';
import MapSearch from './Views/MainMap/MapSearch.jsx';
import SentinelMap from './Views/Sentinel2/SentinelMap.jsx';
import AdminPanel from './Views/AdminPanel/RequestList.jsx';
import IdInDetail from './Views/IdDetail/IdInDetail.jsx';
import TerrainDetail from './Views/AdminPanel/TerrainView.jsx';
import StudyDetail from './Views/AdminPanel/StudyView.jsx';

import { useLocation } from 'react-router-dom';

function AppContent() {
  const location = useLocation();
  const noNavbarRoutes = ['/search-map'];

return (
  <>
    {!noNavbarRoutes.includes(location.pathname) && <AppNavbar />}
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/backend" element={<TestBackend />} />
      <Route path="/about-us/" element={<AboutUs />} />
      <Route path="/terms/" element={<Terms />} />
      <Route path="/register" element={<Register />} />
      <Route path="/user-menu" element={<UserMenu />} />
      <Route path="/password-recovery" element={<PasswordRecoveryPage />} />
      <Route path="/search-map" element={<MapSearch />} />
      <Route path="/sentinel2" element={<SentinelMap />} />
      <Route path="/admin" element={<AdminPanel />} />
      <Route path="/plantaciones/:id" element={<IdInDetail/>} />
      <Route path="/terrain/:id" element={<TerrainDetail/>} />
      <Route path="/study/:id" element={<StudyDetail/>} />


    </Routes>
  </>
);
}

export default function App() {
return (
  <Router>
    <AppContent />
  </Router>
);
}
