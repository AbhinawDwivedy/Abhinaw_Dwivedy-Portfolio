import React, { useState } from "react";
import WindowControls from "#components/WindowControlls";
import { Search } from "lucide-react";
import clsx from "clsx";
import WindowWrapper from "#hoc/WindowWrapper";
import { locations } from "#constants";
import useWindowStore from "#store/window";

const renderList = (name, items, setActiveLocation, activeLocation) => {
  return (
    <div className="mb-6">
      <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide px-3 py-2">{name}</h3>
      <ul className="space-y-1">
        {items.map((item) => (
          <li
            key={item.id}
            onClick={() => setActiveLocation(item)}
            className={clsx(
              "flex items-center gap-2 px-3 py-2 rounded mx-2 cursor-pointer transition-colors",
              item.id === activeLocation.id 
                ? "bg-blue-500 text-white" 
                : "text-gray-700 hover:bg-gray-200"
            )}
          >
            <img src={item.icon} className="w-4 h-4" alt={item.name} />
            <p className="text-sm font-medium truncate">{item.name}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

const Finder = () => {
  const { openWindow } = useWindowStore();
  const finderData = useWindowStore((state) => state.windows.finder.data);
  const [activeLocation, setActiveLocation] = useState(locations.work);

  React.useEffect(() => {
    // If another component opens Finder with a folder object as `data`, use it
    if (finderData && finderData.children) {
      setActiveLocation(finderData);
    }
  }, [finderData]);

  const openItem = (item) => {
    if (item.filetype === "pdf") return openWindow("resume");
    if (item.kind === "folder") return setActiveLocation(item);
    if (["fig", "url"].includes(item.filetype) && item.href)
      return window.open(item.href, "_blank");
    openWindow(`${item.filetype}${item.kind}`, item);
  };

  return (
    <div className="flex flex-col h-full w-full bg-white">
      <div id="window-header" className="shrink-0 border-b border-gray-200">
        <WindowControls target="finder" />
        <Search className="icon" />
      </div>

      <div className="flex flex-1 overflow-hidden">
          <div className="sidebar w-64 border-r border-gray-300 bg-gray-50 overflow-y-auto shrink-0">
          {renderList(
            "Locations",
            // exclude `projects` so it appears as its own section
            Object.values(locations).filter((loc) => loc.type !== "projects"),
            setActiveLocation,
            activeLocation
          )}

          {/* Separate Projects section */}
          {locations.projects && renderList("My Projects", locations.projects.children, setActiveLocation, activeLocation)}
        </div>
        <div className="flex-1 overflow-y-auto bg-white">
          <ul className="content grid grid-cols-3 gap-8 p-8 auto-rows-max w-full">
            {activeLocation?.children?.map((item) => (
              <li
                key={item.id}
                className="flex flex-col items-center cursor-pointer hover:bg-gray-100 p-3 rounded-lg transition-colors justify-start"
                onClick={() => openItem(item)}
              >
                <div className="w-20 h-20 flex items-center justify-center mb-2">
                  <img src={item.icon} alt={item.name} className="w-16 h-16 object-contain" />
                </div>
                <p className="text-xs text-center line-clamp-2 w-24">{item.name}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

const FinderWindow = WindowWrapper(Finder, "finder");

export default FinderWindow;