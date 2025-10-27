import React from "react";
import { Facebook, Twitter, Linkedin, Instagram, Github } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 py-10 px-6">
      <div className="h-1 w-40 mx-auto mb-8 bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-500 rounded-full"></div>

      <div className="flex flex-col items-center justify-center gap-6 text-center">
        <h2 className="text-2xl font-bold text-gray-900">NxtRole.AI</h2>
        <p className="text-gray-600 max-w-md">
          Empowering your career with AI-driven insights, personalized roadmaps, and smart learning paths.
        </p>

        <div className="flex gap-6 mt-4">
          {[
            { icon: <Facebook size={22} />, link: "#" },
            { icon: <Twitter size={22} />, link: "#" },
            { icon: <Linkedin size={22} />, link: "#" },
            { icon: <Instagram size={22} />, link: "#" },
            { icon: <Github size={22} />, link: "#" },
          ].map((item, i) => (
            <a
              key={i}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-gray-100 rounded-full text-gray-700 hover:bg-gradient-to-r hover:from-blue-600 hover:to-indigo-600 hover:text-white transition-all duration-300 shadow-sm hover:shadow-md"
            >
              {item.icon}
            </a>
          ))}
        </div>

        <p className="text-gray-500 text-sm mt-6">
          © 2025 <span className="font-semibold text-gray-800">NxtRole.AI</span> — All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
