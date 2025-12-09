import React from 'react';
import useWindowStore from '#store/window';
import { locations } from '#constants';

const DesktopIcons = () => {
  const { openWindow } = useWindowStore();

  const desktopItems = [
    {
      id: 'ai-resume',
      label: 'AI Resume Analyzer',
      icon: '/images/folder.png',
      fileData: {
        name: 'AI Resume Analyzer Project.txt',
        subtitle: 'AI Resume Analyzer Project',
        image: '/images/project-2.png',
        description: [
          'AI Resume Analyzer is a smart tool that helps you perfect your resume with instant feedback.',
          "Instead of guessing what recruiters want, you get AI-powered insights on keywords, formatting, and overall impact.",
          'Think of it like having a career coach—pointing out strengths, fixing weaknesses, and boosting your chances of landing interviews.',
          "It's built with Next.js and Tailwind, so it runs fast, looks professional, and works seamlessly on any device.",
        ],
      },
    },
    {
      id: 'nike-project',
      label: 'Nike Ecommerce',
      icon: '/images/folder.png',
      fileData: {
        name: 'Nike Project.txt',
        subtitle: 'Nike Ecommerce Website',
        image: '/images/project-1.png',
        description: [
          'The Nike eCommerce website is a sleek and modern platform designed for shopping the latest Nike collections.',
          'It delivers an immersive experience with bold visuals, interactive product displays, and smooth navigation.',
          'Built with Next.js and Tailwind for fast performance and responsive design.',
        ],
      },
    },
    {
      id: 'weather-app',
      label: 'Weather App',
      icon: '/images/folder.png',
      fileData: {
        name: 'Weather App Project.txt',
        subtitle: 'Simple Weather App',
        image: '/images/project-3.png',
        description: [
          'A lightweight weather app showing current conditions and a 7-day forecast.',
          'Uses a minimal UI and fetches data from a free weather API.',
          'Built with React and Tailwind for a clean, responsive design.',
        ],
      },
    },
  ];

  return (
    <div className="desktop-icons fixed left-8 top-20 flex flex-col gap-6 items-start z-20 select-none">
      {desktopItems.map((item) => {
        // try to find a matching project folder in locations.projects
        const projectFolder =
          locations.projects?.children?.find((p) =>
            p.name.toLowerCase().includes(item.label.toLowerCase())
          ) ?? null;

        return (
          <button
            key={item.id}
            className="flex flex-col items-center w-24 text-center text-xs text-white/90"
            onClick={() => {
              if (projectFolder) {
                // open Finder and set its active folder to the project
                openWindow('finder', projectFolder);
              } else {
                openWindow('txtfile', item.fileData);
              }
            }}
          >
            <img src={item.icon} alt={item.label} className="w-16 h-16 mb-2" />
            <span className="whitespace-normal">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
};

export default DesktopIcons;
