import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import './styles/global.css';
import './styles/components.css';
import './styles/Hero.css';
import './styles/TrustBanner.css';
import './styles/EmpoweringShowcase.css';
import './styles/About.css';

function App() {
  return (
    <div className="app-layout">
      <Navbar />
      <Home />
      <Footer />
    </div>
  );
}

export default App;
