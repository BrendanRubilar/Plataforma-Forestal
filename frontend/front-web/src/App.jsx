import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AppNavbar from './core/components/NavBar_Footer/navbar.jsx';
import Home from './Views/Home/Home.jsx';
import Test from './Views/Testing/Test.jsx';
import Login from './Views/UserMenu/Login.jsx';
import TestBackend from './Views/Testing/TestBackend.jsx';
import PublicationPanel from './Views/Publications/PublicationPanel.jsx';
import Publication from './Views/Publications/Publication.jsx';
import PublicationsList from './Views/Publications/PublicationsList.jsx';
import AboutUs from './Views/FooterPages/AboutUs.jsx';
import Terms from './Views/FooterPages/Terms.jsx';
import Register from './Views/UserMenu/Register.jsx';
import UserMenu from './Views/UserMenu/UserMenu.jsx';
import PasswordRecoveryPage from './Views/UserMenu/PasswordRecovery.jsx';
import MapSearch from './Views/Publications/MapSearch.jsx';
import SentinelMap from './Views/Sentinel2/SentinelMap.jsx';

import { useLocation } from 'react-router-dom';

function AppContent() {
  const location = useLocation();
  const noNavbarRoutes = ['/search-map'];

return (
  <>
    {!noNavbarRoutes.includes(location.pathname) && <AppNavbar />}
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/test" element={<Test />} />
      <Route path="/login" element={<Login />} />
      <Route path="/backend" element={<TestBackend />} />
      <Route path="/MakePublication" element={<PublicationPanel />} />
      <Route path="/publications" element={<PublicationsList />} />
      <Route path="/publication/:id" element={<Publication />} />
      <Route path="/about-us/" element={<AboutUs />} />
      <Route path="/terms/" element={<Terms />} />
      <Route path="/register" element={<Register />} />
      <Route path="/user-menu" element={<UserMenu />} />
      <Route path="/password-recovery" element={<PasswordRecoveryPage />} />
      <Route path="/search-map" element={<MapSearch />} />
      <Route path="/sentinel2" element={<SentinelMap />} />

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
