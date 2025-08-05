import React, { useRef, useState, useEffect } from "react";
import Sidebar from "./components/layout/Sidebar";
import MainContent from "./components/layout/MainContent";

const App = () => {
  const [activeSection, setActiveSection] = useState("about");
  const [isLargeScreen, setIsLargeScreen] = useState(window.innerWidth >= 1024);

  const sectionsRef = {
    about: useRef(null),
    experience: useRef(null),
    projects: useRef(null),
    contact: useRef(null),
  };

  const scrollToSection = (id) => {
    const section = sectionsRef[id]?.current;
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

useEffect(() => {
  const container = isLargeScreen
    ? document.getElementById("main-scroll")
    : null;

  if (isLargeScreen && !container) return; // wait until container exists

  const handleScroll = () => {
    const viewHeight = isLargeScreen
      ? container.clientHeight
      : window.innerHeight;

    let activeId = "about";
    let maxVisibility = 0;

    Object.entries(sectionsRef).forEach(([id, ref]) => {
      if (ref.current) {
        const rect = ref.current.getBoundingClientRect();
        const containerRect = isLargeScreen
          ? container.getBoundingClientRect()
          : { top: 0, bottom: viewHeight };

        const elementTop = rect.top - containerRect.top;
        const elementBottom = rect.bottom - containerRect.top;

        const visibleTop = Math.max(0, elementTop);
        const visibleBottom = Math.min(viewHeight, elementBottom);
        const visibleHeight = Math.max(0, visibleBottom - visibleTop);

        const visibility = visibleHeight / rect.height;

        if (visibility > maxVisibility && visibility > 0.3) {
          maxVisibility = visibility;
          activeId = id;
        }
      }
    });

    setActiveSection(activeId);
  };

  if (isLargeScreen) {
    container.addEventListener("scroll", handleScroll);
  } else {
    window.addEventListener("scroll", handleScroll);
  }

  handleScroll(); // run once

  return () => {
    if (isLargeScreen) {
      container?.removeEventListener("scroll", handleScroll);
    } else {
      window.removeEventListener("scroll", handleScroll);
    }
  };
}, [isLargeScreen]); // rerun only when layout changes

  // Watch for screen resize
  useEffect(() => {
    const handleResize = () => {
      setIsLargeScreen(window.innerWidth >= 1024);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="bg-slate-900 min-h-screen">
      {isLargeScreen ? (
        // Large screen: Split layout
        <div className="flex h-screen">
          <div className="w-1/2 xl:w-2/5 fixed h-full">
            <Sidebar
              activeSection={activeSection}
              scrollToSection={scrollToSection}
            />
          </div>
          <div
            className="ml-[50%] xl:ml-[40%] w-1/2 xl:w-3/5 h-screen overflow-y-auto scroll-smooth"
            id="main-scroll"
          >
            <MainContent
              sectionsRef={sectionsRef}
              isLargeScreen={true}
            />
          </div>
        </div>
      ) : (
        // Small/Medium screens: Single column
        <div>
          <Sidebar
            activeSection={activeSection}
            scrollToSection={scrollToSection}
            isMobileLayout={true}
          />
          <MainContent
            sectionsRef={sectionsRef}
            isLargeScreen={false}
          />
        </div>
      )}
    </div>
  );
};

export default App;
