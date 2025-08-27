import React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "./Components/Navbar";
import Homescreen from "./Components/Homescreen";
import Cocktails from "./Components/Cocktails";
import About from "./Components/About";
import Art from "./Components/Art";
import Menu from "./Components/Menu";
import Contact from "./Components/Contact";
gsap.registerPlugin(ScrollTrigger);
const App = () => {
  return (
    <section>
      {/* Navbar Page  */}
      <Navbar />

      {/* HomeScreen Page  */}
      <Homescreen />

      {/* Cocktails Page  */}
      <Cocktails />

      {/* About Page  */}
      <About />

      {/* Art Page  */}
      <Art />

      {/* Menu Page  */}
      <Menu />

      {/* Contact page  */}
      <Contact />
    </section>
  );
};

export default App;
