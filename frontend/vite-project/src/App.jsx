import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import DiseaseDetector from './pages/DiseaseDetector';
import SoilAdvisor from './pages/SoilAdvisor';
import WeatherAlerts from './pages/WeatherAlerts';
import SchemeFinder from './pages/SchemeFinder';
import RiskAlerts from './pages/RiskAlerts';
import ChatbotPage from './pages/ChatbotPage';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/disease" element={<DiseaseDetector />} />
        <Route path="/soil" element={<SoilAdvisor />} />
        <Route path="/weather" element={<WeatherAlerts />} />
        <Route path="/schemes" element={<SchemeFinder />} />
        <Route path="/alerts" element={<RiskAlerts />} />
        <Route path="/chat" element={<ChatbotPage />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
