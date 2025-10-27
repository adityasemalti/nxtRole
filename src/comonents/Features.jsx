import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Briefcase, BookOpen, Brain, Map } from "lucide-react";

const features = [
    {
        title: "Career Recommendations",
        desc: "AI-powered insights to help you choose the best career path based on your skills, interests, and goals.",
        icon: <Briefcase size={40} className="text-indigo-600" />,
    },
    {
        title: "Course Recommendations",
        desc: "Find the perfect learning resources and courses curated for your professional growth.",
        icon: <BookOpen size={40} className="text-blue-600" />,
    },
    {
        title: "Skill Gap Analysis",
        desc: "Understand what skills you’re missing and how to bridge the gap effectively.",
        icon: <Brain size={40} className="text-purple-600" />,
    },
    {
        title: "Personalized Roadmap",
        desc: "Get a customized roadmap tailored to your unique journey towards success.",
        icon: <Map size={40} className="text-cyan-600" />,
    },
];

const Features = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <div
            ref={ref}
            className="min-h-screen bg-white py-20 px-8 flex flex-col items-center justify-center"
        >
            <div className="text-center mb-14">
                <h2 className="text-4xl font-bold text-gray-900 mb-3">
                    Powerful Features to Boost Your Growth
                </h2>
                <p className="text-gray-600 max-w-2xl mx-auto">
                    Discover how NxtRole.AI helps you grow smarter, faster, and stronger with personalized career intelligence.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 max-w-7xl">
                {features.map((feature, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 60, scale: 0.9 }}
                        animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0 }}
                        transition={{
                            duration: 0.7,
                            delay: index * 0.25,
                            ease: [0.25, 0.8, 0.25, 1],
                        }}
                        whileHover={{
                            scale: 1.07,
                            y: -10,
                            boxShadow: "0 20px 40px rgba(59,130,246,0.25)",
                        }}
                        className="relative bg-white border border-gray-100 rounded-2xl p-8 flex flex-col items-center text-center shadow-lg hover:shadow-2xl transition-all duration-500 hover:bg-gradient-to-br hover:from-blue-200 hover:to-white group cursor-pointer overflow-hidden"
                    >
                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-blue-200 to-white opacity-0 group-hover:opacity-100 blur-xl transition-all duration-700 -z-10"></div>

                        <div className="mb-6 bg-gradient-to-r from-indigo-100 via-blue-100 to-cyan-100 p-4 rounded-full shadow-inner group-hover:scale-110 transition-transform duration-500">
                            {feature.icon}
                        </div>

                        <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-indigo-700 transition-colors duration-500">
                            {feature.title}
                        </h3>
                        <p className="text-gray-600 text-sm leading-relaxed group-hover:text-gray-800 transition-colors duration-500">
                            {feature.desc}
                        </p>

                    </motion.div>
                ))}
            </div>

        </div>
    );
};

export default Features;
