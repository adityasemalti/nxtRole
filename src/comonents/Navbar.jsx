import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import logo from "../assets/logo2.png";

const Navbar = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const menuVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" },
    },
    exit: {
      opacity: 0,
      y: -20,
      transition: { duration: 0.3, ease: "easeIn" },
    },
  };

  return (
    <div className="fixed top-0 left-0 w-full h-20 px-6 flex items-center justify-between bg-white shadow-md z-50 border-b border-gray-200">
      <div>
        <img src={logo} alt="logo" className="h-14 w-auto cursor-pointer" />
      </div>

      <div className="hidden md:flex gap-5">
        {["Home", "About", "Features", "Contact"].map((item) => (
          <button
            key={item}
            onClick={() =>
              navigate(
                item === "Home"
                  ? "/"
                  : item === "About"
                  ? "/about"
                  : item === "Contact"
                  ? "/contact"
                  : "#"
              )
            }
            className="relative overflow-hidden border py-2 px-5 rounded-full transition-all duration-300 group"
          >
            <span className="relative z-10 group-hover:text-white transition-colors duration-300">
              {item}
            </span>
            <span className="absolute left-0 top-0 h-full w-0 bg-blue-600 transition-all duration-300 ease-in-out group-hover:w-full rounded-l-full"></span>
          </button>
        ))}

        <button className="bg-gradient-to-r from-gray-700 via-blue-700 to-black text-white font-semibold border-none py-2 px-6 rounded-full shadow-md hover:shadow-lg hover:scale-105 transition-transform duration-300">
          Get Started
        </button>
      </div>

      <div className="md:hidden">
        <button onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="absolute top-20 left-0 w-full bg-white shadow-lg border-t border-gray-200 flex flex-col items-center py-5 gap-4 md:hidden"
          >
            {["Home", "About", "Features", "Contact"].map((item) => (
              <motion.button
                key={item}
                onClick={() => {
                  setMenuOpen(false);
                  navigate(
                    item === "Home"
                      ? "/"
                      : item === "About"
                      ? "/about"
                      : item === "Contact"
                      ? "/contact"
                      : "#"
                  );
                }}
                whileHover={{ scale: 1.05 }}
                className="relative overflow-hidden border py-2 px-5 w-[80%] rounded-full transition-all duration-300 group"
              >
                <span className="relative z-10 group-hover:text-white transition-colors duration-300">
                  {item}
                </span>
                <span className="absolute left-0 top-0 h-full w-0 bg-blue-600 transition-all duration-300 ease-in-out group-hover:w-full rounded-l-full"></span>
              </motion.button>
            ))}

            <motion.button
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-r from-gray-700 via-blue-700 to-black text-white font-semibold border-none py-2 px-6 rounded-full shadow-md hover:shadow-lg transition-transform duration-300"
            >
              Get Started
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Navbar;
