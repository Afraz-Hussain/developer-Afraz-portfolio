import React from 'react';
import { DiMongodb, DiReact, DiNodejsSmall,DiMysql   } from "react-icons/di";
import { SiNextdotjs, SiTailwindcss, SiGooglecloud  } from "react-icons/si";
import { SiLeetcode } from "react-icons/si";
const Home = () => {
  return (
    <div id="Home"
  style={{ background: 'radial-gradient(circle, #111520, #0D0D0D)' }}
  className="
    flex min-h-[350px] md:h-screen w-full flex-col 
    items-center justify-start 
    /* Mobile par kam space (py-10), Laptop par zyada (md:pt-32) */
    pt-20 pb-0 md:pt-32 md:pb-0
    text-center text-white relative overflow-hidden px-4
  "
>
    

    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        <SiNextdotjs className="absolute top-10 left-[10%] text-6xl blur-[1px] animate-pulse" />
        <DiMysql  className="absolute top-20 left-[80%] text-6xl blur-[2px] animate-pulse" />
        <DiReact className="absolute top-40 right-[15%] text-7xl text-blue-400  animate-spin-slow" />
        <DiMongodb className="absolute bottom-32 left-[15%] text-6xl text-green-500 blur-[2px]" />
        <DiNodejsSmall className="absolute bottom-40 right-[10%] text-7xl text-green-400 blur-[2px]" />
       
        <SiGooglecloud className="absolute top-[40%] left-[5%] text-5xl text-blue-300 blur-[1px]" />
   
        <SiLeetcode className="absolute top-[40%] right-[7%] text-6xl blur-[1px] animate-pulse text-orange-700" />
      </div>
      <h3 className="
        mb-3 
        text-[10px] sm:text-base md:text-lg 
        font-mulish 
        bg-clip-text 
        drop-shadow-[0_0_10px_rgba(59,130,246,0.5)]
italic">Frontend Developer // Web Designer</h3>
      <h1
        className="
          font-montserrat 
          text-white 
          text-center 
          uppercase 
          font-bold 
          leading-[0.85]
          text-4xl sm:text-6xl md:text-8xl lg:text-[120px] xl:text-[122px]
          
        "
      >
        <span className="bg-[radial-gradient(circle,_#ffffff,_#3b82f6,_#1e3a8a)] bg-clip-text text-transparent opacity-95">
  MERN
</span>
        Stack <br />
        Specialist.
      </h1>
      <p className="text-[#6E6E6F] max-w-[90%] sm:max-w-xl pt-5 text-sm sm:text-base md:text-lg">
        Engineering High-Performance Web Apps<br/> with Next.js and Cloud Infrastructure
      </p>
      <div className="absolute -z-10 h-[500px] w-[500px] rounded-full bg-blue-500/5 blur-[120px]"></div>



      
    </div>
  );
};

export default Home;