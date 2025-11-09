import React from "react";
import LandingPage from "./components/LandingPage";
import Services from "./components/Services";
import AboutPage from "./components/AboutPage";
import Contact from "./components/Contact";

const App = () => {
  return (
    <div>
      <LandingPage />
      <AboutPage />
      <Services />
      <Contact />
    </div>
  );
};

export default App;
