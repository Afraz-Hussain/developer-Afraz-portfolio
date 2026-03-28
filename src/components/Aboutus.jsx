import React from 'react';
const Aboutus = () => {
  return (
    <div id="aboutus"
      style={{ background: 'linear-gradient(180deg, #0C0C0D, #0F1015)' }}
      className="w-full min-h-screen flex flex-col
       md:flex-row items-center justify-around px-6 py-20 text-white gap-10"
    >
      {/* Text Section */}
      <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left gap-4">
        <h3 className="
          mb-2 
          text-xs sm:text-base md:text-lg 
          font-mono 
          bg-clip-text 
          drop-shadow-[0_0_10px_rgba(59,130,246,0.5)]
          italic
        ">
          About Me
        </h3>
        <h1 className="
          font-montserrat 
          text-white 
          uppercase 
          font-bold 
          leading-[0.85] 
          text-3xl sm:text-4xl md:text-5xl lg:text-[65px] xl:text-[72px]
        ">
          Hey, I'm <br/>
          <span className="
            bg-[radial-gradient(circle,_#ffffff,_#3b82f6,_#1e3a8a)] 
            bg-clip-text text-transparent opacity-95
          ">
            Afraz Hussain
          </span>
        </h1>
        <span className="
          font-Mullish 
          font-italic
          text-lg sm:text-xl md:text-1xl 
          leading-[0.5] 
          text-white/40 block
        ">
          Based in Lahore, Pakistan
        </span>
        <p className="font-montserrat text-justify text-[#6E6E6F] text-sm sm:text-base md:text-lg max-w-lg">
          I bridge the gap between Visual Artistry and Modern Engineering.
           With a foundation in design and a mastery of the MERN Stack, I ship fast,
            responsive websites that don’t just look premium but they feel seamless 
            and scale effortlessly in the Cloud.
        </p>
        <div className='flex flex-col sm:flex-row gap-4 mt-6 justify-center md:justify-start'>
  {/* View Github / Leetcode */}
  <button className="
    bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500
    text-white
    font-mulish
    font-semibold
    px-6 py-3
    rounded-xl
    shadow-lg
    hover:scale-105
    transition
  ">
    <a href="https://github.com/Afraz-Hussain">View Github </a><span className="text-black">//</span> <a href="https://leetcode.com/u/Hussain72/">LeetCode</a>
  </button>

  {/* Download Resume */}
 <a href='https://drive.google.com/file/d/19MtUwrFpD5dhwNesXeq5-DNKn3aRwVmv/view?usp=drive_link'>
 <button className="
    bg-transparent
    border border-white/30
    text-white
    font-mulish
    font-semibold
    px-6 py-3
    rounded-xl
    shadow-md
    hover:bg-white/10
    hover:scale-105
    transition
  ">
    Download Resume
  </button>
 </a>
</div>
      </div>
      {/* Image Section */}
      <div className="flex-1 relative flex justify-center items-center">
  
  {/* 1. Main Glow (Pulsing) */}
  <div className="absolute w-[80%] h-[80%] rounded-full bg-blue-600/20 blur-[100px] animate-pulse"></div>
  
  {/* 2. Secondary Sharp Glow (Rotating/Floating) */}
  <div className="absolute w-[60%] h-[70%] rounded-3xl bg-[#8A58FF]/10 blur-[60px] animate-float -z-10"></div>

  {/* Image with subtle hover tilt/glow */}
  <img 
    src="Afraz.jpg" 
    alt="Afraz Hussain" 
    className="
      w-[300px] sm:w-[370px] md:w-[440px] lg:w-[470px] 
      h-auto object-cover rounded-3xl border border-white/10 
      shadow-2xl z-10 
      transition-all duration-500 hover:scale-[1.02] hover:border-blue-500/30
      animate-float
    "
  />
</div>
    </div>
  );
};

export default Aboutus;