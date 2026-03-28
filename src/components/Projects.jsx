import React from 'react';

const projects = [
  {
    title: "Employee Management System",
    desc: "A MERN-based system to manage employee records with CRUD operations.",
    link: "https://github.com/Afraz-Hussain/emp_system",
  },
  {
    title: "BookMe Clone",
    desc: "A booking platform clone with modern UI and responsive design.",
    link: "https://github.com/Afraz-Hussain/bookmeclone",
  },
  {
    title: "React Admin Dashboard",
    desc: "Admin dashboard with charts, analytics and clean UI.",
    link: "https://github.com/Afraz-Hussain/React-Admin-Dashboard",
  },
  {
    title: "Ecommerce Frontend",
    desc: "Frontend ecommerce app with cart, products and UI interactions.",
    link: "https://github.com/Afraz-Hussain/ecommerce-frontend",
  },
  {
    title: "Javascript Add To Cart",
    desc: "I have created a new javascript add to cart project in which we can select products , increase their quantity and can remove them",
    link: "https://github.com/Afraz-Hussain/javascriptaddtocart",
  },
  {
    title: "Ecommerce Frontend",
    desc: "About Expense tracker with funcationality of chart that got updated when any data/ expense got updated",
    link: "https://github.com/Afraz-Hussain/Full-stack-expense-tracker",
  },
];

const Projects = () => {
  return (
    <div id="project"
      style={{ background: 'linear-gradient(180deg, #0C0C0D, #0F1015)' }}
      className="w-full flex flex-col items-center px-4 py-16 md:py-24 text-white"
    >
      {/* Heading */}
      <div className="text-center mb-12 max-w-4xl">
        <h1 className="font-montserrat uppercase font-black leading-[0.85] text-4xl sm:text-6xl md:text-7xl">
          Featured <br />
          <span className="bg-gradient-to-b from-white to-blue-600 bg-clip-text text-transparent">
            Projects.
          </span>
        </h1>

        <p className="text-[#6E6E6F] mt-4 text-sm sm:text-base font-mulish max-w-xl mx-auto">
          Success stories from clients who trusted my expertise to bring their vision to life.
        </p>
      </div>

      {/* 🔥 Projects Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl">
        {projects.map((proj, index) => (
          <div
            key={index}
            className="
              bg-white/5 
              border border-white/10 
              rounded-2xl 
              p-6 
              backdrop-blur-md
              hover:scale-105 
              hover:border-blue-500/40
              transition
              shadow-lg
            "
          >
            <h2 className="text-xl font-bold mb-2">{proj.title}</h2>
            <p className="text-[#6E6E6F] text-sm mb-4">{proj.desc}</p>

            <a
              href={proj.link}
              target="_blank"
              rel="noopener noreferrer"
              className="
                text-blue-400 
                font-semibold 
                hover:text-blue-300 
                transition
              "
            >
              View Project →
            </a>
          </div>
        ))}
      </div>

      {/* 🔗 GitHub Profile Button */}
      <a
        href="https://github.com/Afraz-Hussain?tab=repositories"
        target="_blank"
        rel="noopener noreferrer"
        className="
          mt-12 
          px-6 py-3 
          rounded-xl 
          bg-gradient-to-r from-blue-500 to-indigo-600 
          text-white 
          font-semibold 
          hover:scale-105 
          transition
        "
      >
        View All Projects
      </a>
    </div>
  );
};

export default Projects;