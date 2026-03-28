import React from 'react'

const Experience = () => {
  return (
    <div>
      <div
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
          text-justify
          bg-clip-text 
          drop-shadow-[0_0_10px_rgba(59,130,246,0.5)]
          italic
        ">
          My Experience And Interests
        </h3>
        <p>I’m a passionate Frontend React Developer with hands-on experience building modern, responsive, and scalable web applications. Currently, I’m working at Techesthe, where I focus on crafting intuitive user interfaces using React and modern frontend technologies. Previously, I worked as a WordPress Developer at Genxe Technologies, where I developed and customized dynamic websites, strengthening my foundation in web development.

Beyond my professional experience, 
I’m deeply driven by continuous learning and growth. I actively contribute to open-source projects, solve algorithmic challenges on LeetCode, and constantly refine my problem-solving skills. This combination of real-world development experience and strong logical thinking allows me to build efficient, user-centric solutions.

<br/><br/>I thrive in environments where I can learn, collaborate, and push boundaries. Whether it’s developing high-performance applications, optimizing user experience, or tackling complex coding problems, I bring dedication, curiosity, and a strong work ethic to everything I do.

<br/><br/>I’m always open to exciting opportunities where I can contribute, grow, and make a meaningful impact.
</p>
        </div>
        </div>
    </div>
  )
}

export default Experience
