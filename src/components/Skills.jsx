import React from 'react'
// React Icons (Reliable & Fast)
import { IoLogoJavascript, IoLogoReact, IoLogoNodejs } from "react-icons/io5";
import { SiTypescript, SiRedux, SiTailwindcss, SiMui, SiMysql ,SiNextdotjs,SiExpress,SiMongodb   } from "react-icons/si";
import { FaNode } from "react-icons/fa6";

const Skills = () => {
  const techStack = [
    { name: "JS", icon: <IoLogoJavascript className="text-[#F7DF1E]" /> },
    { name: "TS", icon: <SiTypescript className="text-[#3178C6]" /> },
    { name: "React", icon: <IoLogoReact className="text-[#61DAFB]" /> },
    { name: "Next.js", icon: <SiNextdotjs className="text-white" /> },
    { name: "Redux", icon: <SiRedux className="text-[#764ABC]" /> },
    { name: "Tailwind", icon: <SiTailwindcss className="text-[#06B6D4]" /> },
    { name: "MUI", icon: <SiMui className="text-[#007FFF]" /> },
    { name: "Node", icon: <FaNode className="text-[#404D59]" /> },
    { name: "Express", icon: <SiExpress className="text-[#0f9d11]" /> },
    { name: "mongoDb", icon: <SiMongodb className="text-[#0f9d11]" /> },
    { name: "mysql", icon: <SiMysql className="text-[#06B6D4]" /> },
  ];

  return (
    <div id="skill"
      style={{ background: 'linear-gradient(180deg, #0C0C0D, #0F1015)' }}
      className="w-full min-h-screen flex flex-col items-center justify-center px-4 py-10 text-white overflow-hidden"
    >
      {/* 🌌 Text Section (Compact Gaps) */}
      <div className="flex flex-col items-center text-center mb-8 max-w-4xl">
      <h3 className="
          mb-2 
          text-xs sm:text-base md:text-lg 
          font-mono 
          bg-clip-text 
          drop-shadow-[0_0_10px_rgba(59,130,246,0.5)]
          italic
        ">
        My current skills
        </h3>
        
        <h1 className="font-montserrat text-white uppercase font-black leading-[0.8] text-5xl sm:text-7xl md:text-8xl">
         My Tech <br />
          <span className="bg-gradient-to-b from-white to-blue-600 bg-clip-text text-transparent">
            Universe.
          </span>
        </h1>

        <p className="text-[#6E6E6F] mt-4 text-sm sm:text-base font-mulish max-w-xl leading-snug">
          Navigating the digital space with a robust constellation of tools designed for performance.
        </p>
      </div>

      {/* 🚀 Skills Grid (Reduced Gaps) */}
      <div className="flex flex-wrap justify-center gap-3 sm:gap-4 max-w-2xl">
      
        {techStack.map((tech, index) => (
          <div 
            key={index} 
            className="group relative flex flex-col items-center justify-center w-20 h-24 sm:w-24 sm:h-28 bg-[#131315] border border-white/5 rounded-xl transition-all duration-300 hover:border-blue-500/40 hover:bg-[#16161a]"
          >
            {/* Glow on hover */}
            <div className="absolute inset-0 bg-blue-600/0 group-hover:bg-blue-600/5 blur-lg rounded-full transition-all"></div>

            <div className="text-3xl sm:text-4xl z-10 grayscale group-hover:grayscale-0 transition-all duration-300">
              {tech.icon}
            </div>
            
            <span className="text-[9px] mt-3 uppercase font-bold tracking-widest text-gray-600 group-hover:text-blue-400 z-10">
              {tech.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Skills
