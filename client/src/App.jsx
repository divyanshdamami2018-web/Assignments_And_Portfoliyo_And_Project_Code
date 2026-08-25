import { Routes, Route } from "react-router-dom";
import Footer from "./Components/Footer/Footer";
import Navbar from "./Components/Navbar/Navbar";
import Home from "./Components/Home/Home";
import Services from "./Components/Services/Services";
import Portfolio from "./Components/Portfolio/Portfolio";
import About from "./Components/About/About";
import Reviews from "./Components/Reviews/Reviews";
import Blog from "./Components/Blog/Blog";
import Contact from "./Components/Contact/Contact";

function App() {
  return (
<>
  <Navbar />
  <Home />
  <Services />
  <Portfolio />
  <About />
  <Reviews />
  <Blog />
  <Contact />
  <Footer/>
</>
  );
}

export default App;