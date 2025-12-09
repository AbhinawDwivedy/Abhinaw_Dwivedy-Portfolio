import React from "react";
import WindowWrapper from "#hoc/WindowWrapper";
import WindowControls from "#components/WindowControlls";
import { gallery } from "#constants";
import useWindowStore from "#store/window";

const Photos = () => {
  const { openWindow } = useWindowStore();

  const openImage = (item) => {
    openWindow("imgfile", item);
  };

  return (
    <div className="w-full h-full bg-white flex flex-col">
      <div id="window-header" className="flex items-center gap-4">
        <WindowControls target="photos" />
        <h3 className="text-sm font-semibold">Photos</h3>
      </div>

      <div className="flex-1 overflow-auto p-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-fr">
          {gallery.map((g, i) => {
            // vary heights for a more dynamic, masonry-like feel
            const heightClass = i % 5 === 0 ? 'h-56' : i % 3 === 0 ? 'h-48' : 'h-40';
            return (
              <button
                key={g.id}
                onClick={() => openImage(g)}
                className={`relative bg-gray-50 rounded-lg overflow-hidden border hover:shadow-lg transition-shadow p-0 group`}
                aria-label={`Open photo ${g.id}`}
              >
                <div className={`w-full ${heightClass} bg-gray-100`}> 
                  <img
                    src={g.img}
                    alt={`photo-${g.id}`}
                    className="w-full h-full object-cover block"
                    loading="lazy"
                  />
                </div>

                <div className="absolute inset-0 pointer-events-none flex items-end">
                  <div className="w-full bg-linear-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-3 text-white text-sm">
                    <div className="flex items-center justify-between">
                      <span className="truncate">Photo {g.id}</span>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A2 2 0 0122 9.618V18a2 2 0 01-2 2H4a2 2 0 01-2-2V9.618a2 2 0 01.447-1.894L7 10m8 0v6M7 10v6" />
                      </svg>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const PhotosWindow = WindowWrapper(Photos, "photos");

export default PhotosWindow;
