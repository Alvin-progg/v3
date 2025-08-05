import React from "react";
import About from "../sections/About";
import Experience from "../sections/Experience";
import Projects from "../sections/Projects"; // ✅ plural matches file name
import Contact from "../sections/Contact";

const MainContent = ({ sectionsRef, isLargeScreen }) => {
  const sections = [
    { id: "about", Component: About, ref: sectionsRef.about },
    { id: "experience", Component: Experience, ref: sectionsRef.experience },
    { id: "projects", Component: Projects, ref: sectionsRef.projects },
    { id: "contact", Component: Contact, ref: sectionsRef.contact },
  ];

  return isLargeScreen ? (
    <main className="p-10 space-y-24 pt-20">
      {sections.map(({ id, Component, ref }) => (
        <section key={id} id={id} ref={ref}>
          <Component />
        </section>
      ))}
    </main>
  ) : (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 pb-16 sm:pb-20">
      <div className="space-y-16 sm:space-y-20">
        {sections.map(({ id, Component, ref }) => (
          <section key={id} id={id} ref={ref}>
            <Component />
          </section>
        ))}
      </div>
    </main>
  );
};

export default MainContent;
