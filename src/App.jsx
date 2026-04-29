import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import CraftedSection from "./components/craftedSection";
import WhyChooseUs from "./components/Why";
import { Box} from "@mui/material";
import InteriorSection from "./components/InteriorSection";



function App() {
  return (
    <>

        <Navbar />
        <HeroSection />
        <CraftedSection></CraftedSection>
        <WhyChooseUs />
        <InteriorSection></InteriorSection>

    </>
  );
}

export default App;
