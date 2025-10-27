import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./comonents/Navbar";
import Hero from "./comonents/Hero";
import Features from "./comonents/Features";
import Footer from "./comonents/Footer";
import About from "./comonents/About";
import Contact from "./comonents/Contact";

const App = () => {
  return (
    <>
      
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Features />
            </>
          }
        />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />
    </>
  );
};

export default App;
