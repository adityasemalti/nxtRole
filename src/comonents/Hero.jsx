import React from "react";
import bg from "../assets/bg.jpg";
import '../App.css'
const Hero = () => {
  return (
    <div
      className="relative h-screen w-full flex items-center justify-center bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${bg})` }}
    >
   
      <div className="absolute inset-0  backdrop-blur-sm"></div>
      
      <div className="relative z-10 text-center px-6 max-w-4xl">
        <h1 className=" text-2xl  sm:text-4xl md:text-6xl font-extrabold text-white text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600  leading-tight drop-shadow-lg animate-fade-in">
          <span className=" my-5 sm:my-2 text-transparent text-5xl bg-clip-text bg-gradient-to-r from-gray-700 via-blue-700 to-black heading">
            NxtRole.AI
          </span>{" "}
          <br />
          Career Guidance & Roadmap Generator
        </h1>

        <p className="text-gray-600 text-lg md:text-xl mt-8 leading-relaxed animate-slide-up">
          “AI-powered platform that helps students and professionals discover
          their ideal career path, explore job roles, and master the right
          skills to grow.”
        </p>

        <div className="mt-10 flex justify-center">
          <button className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-8 py-3 rounded-full font-semibold text-lg shadow-lg hover:shadow-2xl hover:scale-105 transition-transform duration-300">
            Explore Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
