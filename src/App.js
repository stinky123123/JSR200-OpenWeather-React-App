import './App.css';
import './style.css';
import { HashRouter, Routes, Route } from "react-router-dom";
import { Header } from './Components/header';
import { Footer } from './Components/footer';
import Home from './pages/Home';
import Weather from './pages/Weather';
import About from './pages/About';
import Climate from './pages/Climate';


function App() {
  return (
      <div className="wrapper">
        <HashRouter>
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/weather" element={<Weather />} />
            <Route path="/weather/:id" element={<Weather />} />
            <Route path="/about" element={<About />} />
            <Route path="/climate" element={<Climate />} />
          </Routes>
          <Footer />
        </HashRouter>
        </div>
  );
}

export default App;
