import React from "react";
import { motion } from "framer-motion"; // For animation
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

const Hero = () => {
  return (
    <section className="relative w-full h-[500px] bg-gradient-to-r from-indigo-50 to-white overflow-hidden mt-16">
      
      {/* Main content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 flex flex-col-reverse lg:flex-row items-center justify-between h-full">
        
        {/* Text content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="text-center lg:text-left space-y-6 lg:w-1/2"
        >
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight">
            Find the Best <span className="text-indigo-600">Doctors</span> Near You
          </h1>
          <p className="text-gray-600 text-lg sm:text-xl">
            Book appointments, consult top specialists, and manage your health online.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold px-6 py-3 rounded-lg shadow-lg hover:from-purple-500 hover:to-indigo-500 transition-all duration-300"
            >
              Book Appointment
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white border border-indigo-500 text-indigo-600 font-semibold px-6 py-3 rounded-lg shadow hover:bg-indigo-50 transition-colors duration-300"
            >
              Explore Doctors
            </motion.button>
          </div>
        </motion.div>

        {/* Lottie Animation */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="lg:w-1/2 flex justify-center lg:justify-end mb-10 lg:mb-0"
        >
          <DotLottieReact
            src="https://lottie.host/a01b1e0f-84f6-4334-8d2d-ae3f5dcebccd/nefNPjuYyQ.lottie"
            loop
            autoplay
            className="w-80 h-96"
          />
        </motion.div>

      </div>

      {/* Floating animated elements */}
      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-10 left-10 w-6 h-6 bg-indigo-400 rounded-full opacity-70"
      />
      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-20 right-20 w-8 h-8 bg-purple-400 rounded-full opacity-70"
      />
    </section>
  );
};

export default Hero;
