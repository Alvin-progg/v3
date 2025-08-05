import React from 'react';
import ProjectCard from '../ProjectCard';

const Projects = () => (
  <section id="projects" className="mb-24 ">
    <h3 className="text-3xl font-bold text-slate-200 mb-12 relative">
      Featured Projects
      <span className="absolute -bottom-3 left-0 w-12 h-0.5 bg-teal-300" />
    </h3>
    <div className="space-y-8">
      <ProjectCard title="EduCore" description="" technologies={['CPP']} />
      <ProjectCard title="Canva Tutorial App" description="A application that provides tutorials in using Canva" technologies={['React Native', 'Tailwind']} />
      <ProjectCard title="Weather Dashboard" description="Responsive weather app..." technologies={['JavaScript', 'Chart.js',]} />
      <ProjectCard title="v2 Portfolio" description="Responsive Web portfolio V2" technologies={['React', 'Chakra UI', 'Tailwind']} />
      <ProjectCard title="v1 Portfolio" description="Responsive Web portfolio V1" technologies={['JavaScript', 'HTML', 'Tailwind']} />
    </div>
  </section>
);

export default Projects;
