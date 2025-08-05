import React from 'react';

const ExperienceItem = ({ title, company, date, description, isLast }) => (
  <div className={`relative ${!isLast ? 'pb-12' : ''}`}>
    {!isLast && <div className="absolute left-0 top-12 bottom-0 w-px bg-slate-700" />}
    <div className="relative flex items-start">
      <div className="flex-shrink-0 w-3 h-3 bg-teal-300 rounded-full mt-2 z-10" />
      <div className="ml-6">
        <h4 className="text-xl font-semibold text-slate-200">{title}</h4>
        <div className="text-teal-300 font-medium">{company}</div>
        <div className="text-sm text-slate-400 mb-3">{date}</div>
        <p className="text-slate-400">{description}</p>
      </div>
    </div>
  </div>
);

export default ExperienceItem;
