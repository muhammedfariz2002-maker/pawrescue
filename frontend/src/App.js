import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
//import TopBar from './components/TopBar';       // optional
import Navbar from './components/Navbar';
import Home from './pages/Home';
import RescuedPetsPage from './pages/RescuedPetsPage';
import ReportPetPage from './pages/ReportPetPage';
import ContactPage from './pages/ContactPage';
import AboutPage from './pages/AboutPage';
import TeamSection from './components/TeamSection';
import TeamPage from './pages/TeamPage';
import Login from './pages/LoginPage';
import Signup from './pages/UserSignupPage';
import ReportsPage from './pages/ReportsPage';

function App() {
  return (
    <Router>
      <Navbar />     {/* main navigation links */}
      <Routes>
        <Route path="/" element={<Home />} />
        {/* Other pages will be added later */}
        <Route path="/rescued" element={<RescuedPetsPage />} />
        <Route path="/report" element={<ReportPetPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/team" element={<TeamPage />} />
        <Route path="/login" element={<Login />}/>
        <Route path="/signup" element={<Signup />}/>
        <Route path="/reports" element={<ReportsPage />}/>

      </Routes>
      {/* Footer can be added here later */}
    </Router>
  );
}

export default App;
