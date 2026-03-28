import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { TextAlignJustify, X } from 'lucide-react';

const Header = () => {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <nav style={{ background: 'radial-gradient(circle, #111520, #0D0D0D)' }}
      className="text-white px-4 py-3 sticky top-0 z-50 font-['Mulish'] border-b border-white/5">
      <div className="flex justify-between items-center max-w-7xl mx-auto">

        {/* Logo */}
        <Link to="/" onClick={closeMenu} className="text-xl font-bold tracking-tighter cursor-pointer shrink-0">
          <span className="font-mono text-3xl tracking-tighter bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]">
            Afraz Hussain
          </span>
        </Link>

        <div className="flex items-center gap-6">
          {/* Menu Items */}
          <ul className={`
  ${open ? 'flex' : 'hidden'} 
  flex-col md:flex-row 
  absolute top-[70px] left-1/2 -translate-x-1/2 
  bg-[#0D0D0D] md:bg-white/5 md:backdrop-blur-md md:border md:border-white/10
  text-lg rounded-xl px-8 py-6 md:py-4
  shadow-lg items-center gap-6 md:gap-8
  w-[90%] md:w-auto
`}>
            
            <li>
              {/* Experience link - Make sure Route path in App.jsx is "/experience" */}
              <NavLink to="/experience" onClick={closeMenu} className={({ isActive }) => 
                `font-mono cursor-pointer font-medium transition hover:text-blue-400 ${isActive ? 'text-blue-400' : 'text-white'}`
              }>Experience</NavLink>
            </li>

            <li>
              <NavLink to="#" onClick={closeMenu} className={({ isActive }) => 
                `font-mono cursor-pointer font-medium transition hover:text-blue-400 ${isActive ? 'text-blue-400' : 'text-white'}`
              }>Portfolio</NavLink>
            </li>

            <li>
              <a href="https://drive.google.com/file/d/19MtUwrFpD5dhwNesXeq5-DNKn3aRwVmv/view?usp=drive_link" target="_blank" rel="noreferrer" className="font-mono cursor-pointer font-medium text-white hover:text-blue-400 transition">
                Resume
              </a>
            </li>
          </ul>

          {/* Toggle Button Fix: Added !open */}
          <button 
  onClick={() => setOpen(!open)} 
  className="focus:outline-none p-2 hover:bg-white hover:text-black rounded-full transition"
>
  {open ? <X size={28} /> : <TextAlignJustify size={28} />}
</button>
        </div>
      </div>
    </nav>
  );
};

export default Header;
