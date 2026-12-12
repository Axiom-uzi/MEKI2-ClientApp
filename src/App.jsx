import { Routes, Route, Navigate } from 'react-router-dom';

import MainLayout from './layouts/MainLayout';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Campaigns from './pages/Campaigns';
import Contact from './pages/Contact';

function App() {
  return (
    <Routes>

      {/* Public Website */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/campaigns" element={<Campaigns />} />
        <Route path="/contact" element={<Contact />} />
      </Route>

      {/* Future Application Routes */}
      <Route path="/dashboard" element={<Navigate to="/login" />} />

    </Routes>
  );
}

export default App;