import React from "react";
import Hero from "./components/Hero";
import LoveLetter from "./components/LoveLetter";
import Timeline from "./components/Timeline";
import Reasons from "./components/Reasons";
import Gallery from "./components/Gallery";
import MusicPlayer from "./components/MusicPlayer";
import Finale from "./components/Finale";
import Hearts from "./components/Hearts";
import { useEffect } from "react";
function useFadeOnScroll() {
  useEffect(() => {
    const sections = document.querySelectorAll("section");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.1 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => sections.forEach((section) => observer.unobserve(section));
  }, []);
}

function App() {
  useFadeOnScroll();

  return (
    <div className="app-container">
      <Hearts/>
      <MusicPlayer />
      <Hero />
      <LoveLetter />
      <Timeline />
      <Reasons />
      <Gallery />
      <Finale />
    </div>
  );
}

export default App;