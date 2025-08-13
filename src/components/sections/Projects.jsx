import React from 'react';
import ProjectCard from '../ProjectCard';

const Projects = () => (
  <section id="projects" className="mb-24 ">
    <h3 className="text-3xl font-bold text-slate-200 mb-12 relative">
      Featured Projects
      <span className="absolute -bottom-3 left-0 w-12 h-0.5 bg-teal-300" />
    </h3>
    <div className="space-y-8">
      <ProjectCard title="EduCore" description="EduCore is a C++ school management system that organizes student, course, grade, attendance, and teacher records with an easy menu interface, file saving, and report generation." technologies={['CPP']} />
      <ProjectCard title="Canva Tutorial App" description="This application teaches users how to use Canva through step-by-step tutorials, helping them learn design tools and techniques with an easy-to-use interface and organized lessons." technologies={['React Native', 'Tailwind']} />
      <ProjectCard title="Weather Dashboard" description="A responsive weather app that shows real-time weather updates for any location, adjusting its layout for phones, tablets, and desktops.." technologies={['JavaScript', 'Chart.js',]} />
      <ProjectCard title="v2 Portfolio" description="A responsive web portfolio (version 2) that displays projects, skills, and experience, optimized for all devices." technologies={['React', 'Chakra UI', 'Tailwind']} />
      <ProjectCard title="v1 Portfolio" description="A responsive web portfolio (version 1) highlighting projects, skills, and background, built to adapt its layout for phones, tablets, and desktops." technologies={['JavaScript', 'HTML', 'Tailwind']} />
    </div>
  </section>
);

export default Projects;
