import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Issues from "./pages/Issues";
import Careers from "./pages/Careers";
import Gallery from "./pages/Gallery";
import About from "./pages/About";
import Login from "./pages/Login";
import JoinUs from "./pages/JoinUs";
import ScrollEffects from "./components/ScrollEffects";
import Footer from "./components/Footer";

import { LanguageProvider } from "./context/LanguageContext";

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <ScrollEffects />
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/issues" element={<Issues />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/login" element={<Login />} />
          <Route path="/join-us" element={<JoinUs />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;