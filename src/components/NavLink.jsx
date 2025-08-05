import React from 'react';

const NavLink = ({ href, children, isActive, scrollToSection }) => (
  <li className="group">
    <button
      onClick={() => scrollToSection(href)}
      className={`flex items-center py-3 text-sm font-medium uppercase tracking-widest transition-all duration-300 ${
        isActive ? 'text-teal-300' : 'text-slate-500 hover:text-slate-200'
      }`}
    >
      <span
        className={`mr-4 h-px bg-slate-600 transition-all duration-300 group-hover:w-16 group-hover:bg-slate-200 ${
          isActive ? 'w-16 bg-teal-300' : 'w-8'
        }`}
      />
      {children}
    </button>
  </li>
);

export default NavLink;
