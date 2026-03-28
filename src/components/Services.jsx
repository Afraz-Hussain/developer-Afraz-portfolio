import React from 'react'
import { CodeXml, Layers, Globe } from 'lucide-react';

const Services = () => {
  return (
    <div id="service"
      style={{ background: 'linear-gradient(180deg, #0C0C0D, #0F1015)' }}
      className="w-full min-h-screen flex flex-col items-center justify-center px-6 py-20 text-white"
    >
      {/* Section Header */}
      <div className="text-center mb-16">
      <h3 className="
          mb-2 
          text-xs sm:text-base md:text-lg 
          font-mono 
          bg-clip-text 
          drop-shadow-[0_0_10px_rgba(59,130,246,0.5)]
          italic
        ">
         What I Do
        </h3>
        <h1 className="
          font-montserrat 
          text-white 
          uppercase 
          font-bold 
          leading-[0.85] 
          text-3xl sm:text-4xl md:text-5xl lg:text-[65px] xl:text-[72px]
        ">
          My <br/>
          <span className="bg-gradient-to-b from-white to-blue-600 bg-clip-text text-transparent">
           Expertise
          </span>
        </h1>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl w-full">
   
        <div className="group relative bg-[#131315] border border-white/5 p-8 rounded-2xl flex flex-col items-start gap-4 transition-all duration-300 hover:bg-[#1E1F3A] hover:-translate-y-2">
          <div className="p-3 bg-[#4159E8]/10 rounded-lg group-hover:bg-[#4159E8] transition-colors duration-300">
            <CodeXml className="text-3xl text-[#4159E8] group-hover:text-white" />
          </div>
          <h1 className="text-2xl font-bold font-montserrat">Frontend Development</h1>
          <p className="text-[#6E6E6F] leading-relaxed">
            I build fast, scalable frontends using React and Next.js with performance and UX baked in. 
            Clean architecture that feels intentional.
          </p>
        </div>
        <div className="group relative bg-[#131315] border border-white/5 p-8 rounded-2xl flex flex-col items-start gap-4 transition-all duration-300 hover:bg-[#1E1F3A] hover:-translate-y-2">
          <div className="p-3 bg-purple-500/10 rounded-lg group-hover:bg-purple-500 transition-colors duration-300">
            <Layers className="text-3xl text-purple-500 group-hover:text-white" />
          </div>
          <h1 className="text-2xl font-bold font-montserrat">Full Stack Solutions</h1>
          <p className="text-[#6E6E6F] leading-relaxed">
            Seamlessly integrating MERN stack to create robust backends with optimized databases 
            and secure API endpoints.
          </p>
        </div>
        <div className="group relative bg-[#131315] border border-white/5 p-8 rounded-2xl flex flex-col items-start gap-4 transition-all duration-300 hover:bg-[#1E1F3A] hover:-translate-y-2">
          <div className="p-3 bg-cyan-500/10 rounded-lg group-hover:bg-cyan-500 transition-colors duration-300">
            <Globe className="text-3xl text-cyan-500 group-hover:text-white" />
          </div>
          <h1 className="text-2xl font-bold font-montserrat">Cloud Deployment</h1>
          <p className="text-[#6E6E6F] leading-relaxed">
            Deploying and scaling applications on Cloud infrastructure, ensuring 99.9% uptime 
            and global availability.
          </p>
        </div>
      </div>
    </div>
  )
}
export default Services
