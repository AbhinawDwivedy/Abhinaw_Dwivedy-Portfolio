import React from "react";
import WindowWrapper from "#hoc/WindowWrapper";
import WindowControls from "#components/WindowControlls";
import { Eye, DownloadCloud } from "lucide-react";

const snapshots = [
  {
    id: 1,
    title: "Portfolio v1",
    note: "Early static portfolio built with plain HTML/CSS.",
    img: "/images/project-1.png",
    href: "/images/project-1.png",
  },
  {
    id: 2,
    title: "AI Resume Analyzer",
    note: "Prototype showing resume parsing and recommendations.",
    img: "/images/project-2.png",
    href: "/images/project-2.png",
  },
  {
    id: 3,
    title: "Food Delivery App",
    note: "Mobile-first ordering experience built with React Native.",
    img: "/images/project-3.png",
    href: "/images/project-3.png",
  },
  {
    id: 4,
    title: "Gallery (Old)",
    note: "A lightweight gallery layout used for experiments.",
    img: "/images/gal1.png",
    href: "/images/gal1.png",
  },
];

const Archive = () => {
  return (
    <div className="w-full h-full bg-white flex flex-col">
      <div id="window-header" className="flex items-center gap-4">
        <WindowControls target="archive" />
        <h3 className="text-sm font-semibold">Archive — Project Snapshots</h3>
      </div>

      <div className="p-6 overflow-auto flex-1">
        <p className="mb-4 text-sm text-gray-600">
          A curated gallery of older projects and prototypes. Click "View" to open the image, or "Download" to save a copy.
        </p>

        <ul className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {snapshots.map((s) => (
            <li key={s.id} className="bg-gray-50 rounded-lg p-3 flex flex-col">
              <div className="h-36 w-full mb-3 bg-white rounded overflow-hidden flex items-center justify-center">
                <img src={s.img} alt={s.title} className="object-contain h-full" />
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-medium mb-1">{s.title}</h4>
                <p className="text-xs text-gray-500 mb-3 line-clamp-2">{s.note}</p>
              </div>

              <div className="mt-2 flex items-center gap-2">
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-sm flex items-center gap-2"
                >
                  <Eye className="icon" />
                  <span>View</span>
                </a>

                <a href={s.href} download className="btn btn-sm outline flex items-center gap-2">
                  <DownloadCloud className="icon" />
                  <span>Download</span>
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const ArchiveWindow = WindowWrapper(Archive, "archive");

export default ArchiveWindow;
