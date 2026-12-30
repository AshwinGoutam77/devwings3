"use client";
import React, { useEffect, useState, MouseEvent } from "react";
import "./style.css";

interface TablecontentProps {
  titles: string[];
  targetClass: string;
}

const Tablecontent: React.FC<TablecontentProps> = ({ targetClass, titles }) => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [progressHeight, setProgressHeight] = useState<number>(0);

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll<HTMLElement>(`.${targetClass}`);
      if (!sections.length) return;

      const scrollPosition = window.scrollY + 200;
      let currentActive = 0;

      sections.forEach((section, index) => {
        const top = section.offsetTop;
        const height = section.offsetHeight;

        if (scrollPosition >= top) {
          currentActive = index;
        }
      });

      setActiveIndex(currentActive);

      // Calculate vertical progress percentage based on active section index
      const totalItems = titles.length;
      if (totalItems > 1) {
        const progressPercentage = (currentActive / (totalItems - 1)) * 100;
        setProgressHeight(progressPercentage);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Trigger initial position check

    return () => window.removeEventListener("scroll", handleScroll);
  }, [targetClass, titles]);

  const handleNavClick = (
    e: MouseEvent<HTMLLIElement>,
    navItem: string,
    index: number
  ): void => {
    e.preventDefault();
    const targetSection = document.querySelector(
      `[data-nav="${navItem}"]`
    ) as HTMLElement;

    if (targetSection) {
      const offset = targetSection.offsetTop - 120;
      window.scrollTo({
        top: offset,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="toc-container">
      <span className="toc-title">ON THIS PAGE</span>

      <div className="toc-timeline-wrapper">
        {/* Background connector line */}
        <div className="toc-line-bg" />

        {/* Dynamic active line filler */}
        <div
          className="toc-line-active"
          style={{ height: `${progressHeight}%` }}
        />

        <ul className="toc-list">
          {titles?.map((title, index) => {
            const isActive = index === activeIndex;
            const isPassed = index <= activeIndex;

            return (
              <li
                key={index}
                className={`toc-item ${isActive ? "active" : ""}`}
                onClick={(e) => handleNavClick(e, title, index)}
              >
                <div className={`toc-circle ${isPassed ? "active-circle" : ""}`}>
                  {index + 1}
                </div>
                <span className={`toc-label ${isPassed ? "active-label" : ""}`}>
                  {title}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default Tablecontent;