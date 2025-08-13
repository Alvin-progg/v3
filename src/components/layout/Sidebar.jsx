import React, { useState } from 'react';
import NavLink from '../NavLink';
import { FaFacebook, FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";

const Sidebar = ({ activeSection, scrollToSection, isMobileLayout = false }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavClick = (id) => {
    scrollToSection(id);
    if (isMobileLayout) {
      setIsMobileMenuOpen(false);
    }
  };

  if (isMobileLayout) {
    // Mobile/Tablet Layout (single column)
    return (
      <div className="px-4 sm:px-6 pt-16 pb-8 sm:pt-20 sm:pb-12">
        <div className="max-w-4xl mx-auto">
          {/* Header content */}
          <div className="text-center sm:text-left">
            <h1 className="text-4xl sm:text-5xl font-bold text-slate-200 mb-3 sm:mb-4">
              Alvin Aloya
            </h1>
            <h2 className="text-xl sm:text-2xl font-semibold text-slate-400 mb-6 sm:mb-8">
              Full Stack Developer
            </h2>
            <p className="text-base sm:text-lg text-slate-400 max-w-lg mx-auto sm:mx-0 leading-relaxed mb-8 sm:mb-12">
              I build exceptional digital experiences that combine beautiful design with robust functionality.
            </p>

            {/* Social links */}
            <div className="flex justify-center sm:justify-start gap-4 sm:gap-6 text-2xl sm:text-3xl text-slate-400 mb-12 sm:mb-16">
              <a 
                href="https://www.facebook.com/alvin.sucke/" 
                className="hover:text-teal-300 transition-colors duration-200"
                aria-label="Facebook"
              >
                <FaFacebook />
              </a>
              <a 
                href="https://github.com/Alvin-progg" 
                className="hover:text-teal-300 transition-colors duration-200"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>
              <a 
                href="https://www.instagram.com/aloyaalvin/" 
                className="hover:text-teal-300 transition-colors duration-200"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>
              <a 
                href="https://www.linkedin.com/in/alvin-aloya-45248b340/" 
                className="hover:text-teal-300 transition-colors duration-200"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Large Screen Layout (split screen sidebar)
  return (
    <div className="w-full h-screen bg-slate-900 flex flex-col justify-center">
      <div className="px-16 xl:px-20 flex flex-col justify-center min-h-screen">
        {/* Header section */}
        <div>
          <h1 className="text-5xl font-bold text-slate-200 mb-4">
            Alvin Aloya
          </h1>
          <h2 className="text-3xl font-bold text-slate-400 mb-6">
            Full Stack Developer
          </h2>
          <p className="text-lg text-slate-400 mb-8 max-w-md leading-relaxed">
            I build exceptional digital experiences that combine beautiful design with robust functionality.
          </p>
        </div>

        {/* Navigation */}
        <nav className="mt-12">
          <ul className="space-y-2">
            {['about', 'experience', 'projects', 'contact'].map((id) => (
              <NavLink
                key={id}
                href={id}
                isActive={activeSection === id}
                scrollToSection={scrollToSection}
              >
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </NavLink>
            ))}
          </ul>
        </nav>

        {/* Social links */}
        <div className="text-white flex gap-x-10 text-4xl pt-20 min-md:text-2xl">
          <a href="https://www.facebook.com/alvin.sucke/" className="hover:text-teal-300 transition-colors text-gray-500 duration-200">
            <FaFacebook />
          </a>
          <a href="https://github.com/Alvin-progg" className="hover:text-teal-300 transition-colors text-gray-500 duration-200">
            <FaGithub />
          </a>
          <a href="https://www.instagram.com/aloyaalvin/" className="hover:text-teal-300 transition-colors text-gray-500 duration-200">
            <FaInstagram />
          </a>
          <a href="https://www.linkedin.com/in/alvin-aloya-45248b340/" className="hover:text-teal-300 transition-colors text-gray-500 duration-200">
            <FaLinkedin />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;