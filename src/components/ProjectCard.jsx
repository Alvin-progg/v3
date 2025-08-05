import React from 'react';

const ProjectCard = ({ title, description, technologies }) => (
  <div className="group relative p-6 bg-slate-800/50 rounded-lg border border-slate-700/50 hover:bg-slate-800/80 hover:border-slate-600/50 transition-all duration-300 hover:-translate-y-2">
    <div className="absolute inset-0 bg-gradient-to-r from-teal-500/10 to-blue-500/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    <div className="relative">
      <h4 className="text-xl font-semibold text-slate-200 mb-3 group-hover:text-teal-300 transition-colors">{title}</h4>
      <p className="text-slate-400 mb-4">{description}</p>
      <div className="flex flex-wrap gap-2">
        {technologies.map((tech, i) => (
          <span key={i} className="px-3 py-1 text-xs font-medium text-teal-300 bg-teal-900/30 rounded-full border border-teal-500/30">{tech}</span>
        ))}
      </div>
    </div>
  </div>
);

export default ProjectCard;
