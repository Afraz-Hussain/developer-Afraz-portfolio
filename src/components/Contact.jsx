import React from 'react';
// React Icons use kar rahe hain jo 100% stable hain
import { FaGithub, FaLinkedinIn, FaInstagram, FaPhoneAlt } from "react-icons/fa";
import { IoMail } from "react-icons/io5";
import { HiTrophy } from "react-icons/hi2";

const Contact = () => {
  return (
    <div id="contact"
      style={{ background: 'linear-gradient(180deg, #0C0C0D, #0F1015)' }}
      className="w-full flex flex-col items-center justify-center px-4 py-20 text-white relative overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-blue-600/5 blur-[120px] -z-10"></div>

      {/* 🔥 Heading */}
      <div className="text-center max-w-4xl mb-12">
        <h2 className="font-montserrat uppercase font-black leading-[0.8] tracking-tighter text-3xl sm:text-4xl md:text-6xl lg:text-[80px]">
          Ready To <br /> 
          <span className="bg-gradient-to-b from-white to-blue-600 bg-clip-text text-transparent">Work</span> <br /> 
          with your team
        </h2>
        <p className='text-[#6E6E6F] font-mulish mt-8 text-sm sm:text-lg max-w-xl mx-auto'>
          Provide as many details as possible, and expect a response within 24 hours.
        </p>
      </div>

      {/* 📞 Contact Info Card */}
      <div className="flex flex-col sm:flex-row items-center gap-6 text-sm sm:text-base font-mono mb-12">
        <a href="mailto:afrazmuhmmad310@gmail.com" className="flex items-center gap-3 bg-white/5 px-6 py-3 rounded-full border border-white/10 hover:border-blue-500/50 transition-all">
          <IoMail size={20} className="text-blue-500" /> afrazmuhmmad310@gmail.com
        </a>
        <a href="tel:+03124928496" className="flex items-center gap-3 bg-white/5 px-6 py-3 rounded-full border border-white/10 hover:border-blue-500/50 transition-all">
          <FaPhoneAlt size={18} className="text-blue-500" /> +03124928496
        </a>
      </div>

      {/* 🌐 Social Icons */}
      <div className="flex gap-4">
        <a href="https://github.com/Afraz-Hussain" target="_blank" rel="noreferrer" className="p-4 rounded-2xl bg-[#131315] border border-white/5 hover:border-blue-500 hover:-translate-y-1 transition-all duration-300">
          <FaGithub size={24} />
        </a>
        <a href="https://www.linkedin.com/in/muhmmad-afraz-hussain/" className="p-4 rounded-2xl bg-[#131315] border border-white/5 hover:border-blue-500 hover:-translate-y-1 transition-all duration-300">
          <FaLinkedinIn size={24} />
        </a>
        <a href="https://leetcode.com/u/Hussain72/" className="p-4 rounded-2xl bg-[#131315] border border-white/5 hover:border-blue-500 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center">
          <span className="font-bold text-sm uppercase">LC</span>
        </a>
        <a href="https://www.instagram.com/muhmmadafrazhussain/" className="p-4 rounded-2xl bg-[#131315] border border-white/5 hover:border-blue-500 hover:-translate-y-1 transition-all duration-300">
          <FaInstagram size={24} />
        </a>
      </div>

      {/* 🏆 Achievements Section */}
      <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-4xl w-full">
        <div className="group bg-[#131315] border border-white/5 rounded-3xl p-8 flex items-center gap-6 hover:border-blue-500/30 transition-all">
          <div className="p-4 bg-blue-500/10 rounded-2xl group-hover:bg-blue-500 transition-colors">
            <HiTrophy className="text-blue-500 group-hover:text-white" size={32} />
          </div>
          <div className="text-left">
            <h3 className="text-3xl font-bold text-white">80+</h3>
            <p className="text-[#6E6E6F] text-xs uppercase tracking-widest mt-1">SQL Problems Solved</p>
          </div>
        </div>

        <div className="group bg-[#131315] border border-white/5 rounded-3xl p-8 flex items-center gap-6 hover:border-blue-500/30 transition-all">
          <div className="p-4 bg-purple-500/10 rounded-2xl group-hover:bg-purple-500 transition-colors">
            <HiTrophy className="text-purple-500 group-hover:text-white" size={32} />
          </div>
          <div className="text-left">
            <h3 className="text-3xl font-bold text-white">Top 150 + </h3>
            <p className="text-[#6E6E6F] text-xs uppercase tracking-widest mt-1">Leetcode Problems Solved</p>
          </div>

         
        </div>
        <div className="group bg-[#131315] border border-white/5 rounded-3xl p-8 flex items-center gap-6 hover:border-blue-500/30 transition-all">
          <div className="p-4 bg-purple-500/10 rounded-2xl group-hover:bg-purple-500 transition-colors">
            <HiTrophy className="text-red-500 group-hover:text-white" size={32} />
          </div>
          <div className="text-left">
            <h3 className="text-3xl font-bold text-white">7 bands </h3>
            <p className="text-[#6E6E6F] text-xs uppercase tracking-widest mt-1">Secured 7 bands in IELTS</p>
          </div>

         
        </div>
        <div className="group bg-[#131315] border border-white/5 rounded-3xl p-8 flex items-center gap-6 hover:border-blue-500/30 transition-all">
          <div className="p-4 bg-purple-500/10 rounded-2xl group-hover:bg-purple-500 transition-colors">
            <HiTrophy className="text-red-500 group-hover:text-white" size={32} />
          </div>
          <div className="text-left">
            <h3 className="text-3xl font-bold text-white">Open Source  </h3>
            <p className="text-[#6E6E6F] text-xs uppercase tracking-widest mt-1">Contributed in research project for student of  UIC</p>
          </div>

         
        </div>
      </div>
    </div>
  );
};

export default Contact;
