import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AppNavbar from './core/components/navbar.jsx';
import Home from './pages/Home.jsx';
import Test from './pages/Test.jsx';
import Login from './pages/Login.jsx';
import TestBackend from './pages/testBackend.jsx';
import PublicationPanel from './pages/PublicationPanel.jsx';
import Publication from './pages/Publication.jsx';
import PublicationsList from './pages/PublicationsList.jsx';
import AboutUs from './pages/AboutUs.jsx';
import Terms from './pages/Terms.jsx';
import Register from './pages/Register.jsx';


export default function App() {
  return (
    <Router>
      {/* Usamos Fragment para no añadir un div extra */}
      <>
        {/* Navbar visible en todas las páginas */}
        <AppNavbar />

        {/* Contenido dinámico según la ruta */}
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



       




        </Routes>
      </>
    </Router>
  );
}
