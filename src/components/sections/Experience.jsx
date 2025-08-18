import React from 'react';
import ExperienceItem from '../ExperienceItem';

const Experience = () => (
  <section id="experience" className="mb-24 ">
    <h3 className="text-3xl font-bold text-slate-200 mb-12 relative">
      Experience
      <span className="absolute -bottom-3 left-0 w-12 h-0.5 bg-teal-300" />
    </h3>
    <div className="space-y-8">
      <ExperienceItem title="WeteckDev" company="Front-end Dev" date="2025-present" description="front end developer for the company" />
      <ExperienceItem title="College Student" company="Batstate-u" date="2024-present" description="Deans Lister" />
      <ExperienceItem title="SHS Graduate" company="AAMSHS" date="2022-2024" description="With Honors" />
      <ExperienceItem title="HS Graduate" company="MNHS" date="2018-2021" description="With Honors" isLast />

    </div>
  </section>
);

export default Experience;
