import React from "react";
import { motion } from "framer-motion";
import { Users, Target, Code, Rocket } from "lucide-react";
import aboutImg from "../assets/logo.jpg"; 

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50 pt-28 pb-16 px-6 sm:px-10 font-sans">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex-1"
        >
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-5">
            About <span className="text-blue-600">NxtRole.AI</span>
          </h1>
          <p className="text-gray-700 text-lg leading-relaxed mb-6">
            NxtRole.AI is an innovative platform designed to help professionals and businesses
            grow smarter with AI-driven solutions. We believe in empowering individuals with
            intelligent tools that automate tasks, enhance creativity, and simplify digital workflows.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Our mission is to bring efficiency, precision, and intelligence to your daily digital
            operations. From personalized AI assistance to automated workflows, NxtRole.AI is
            your next big step toward the future of smart productivity.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex-1 flex justify-center"
        >
          <img
            src={aboutImg}
            alt="About illustration"
            className="w-[90%] sm:w-[80%] max-w-md rounded-3xl shadow-xl"
          />
        </motion.div>
      </div>

      <div className="mt-20 max-w-6xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold text-gray-900 mb-10"
        >
          What Drives Us
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: <Users className="w-10 h-10 text-blue-600" />,
              title: "Our Team",
              desc: "A passionate group of innovators, developers, and designers working towards one goal: the future.",
            },
            {
              icon: <Target className="w-10 h-10 text-blue-600" />,
              title: "Our Vision",
              desc: "To redefine how AI integrates into professional and personal workflows for better efficiency.",
            },
            {
              icon: <Code className="w-10 h-10 text-blue-600" />,
              title: "Our Technology",
              desc: "Built using cutting-edge frameworks, ensuring reliability, performance, and scalability.",
            },
            {
              icon: <Rocket className="w-10 h-10 text-blue-600" />,
              title: "Our Goal",
              desc: "To make AI accessible, intuitive, and beneficial for everyone, regardless of technical background.",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-white border border-gray-200 rounded-2xl shadow-md p-8 hover:shadow-lg transition-all duration-500 hover:-translate-y-2"
            >
              <div className="flex justify-center mb-5">{item.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
