import React from "react";
import WindowWrapper from "#hoc/WindowWrapper";
import WindowControls from "#components/WindowControlls";
import useWindowStore from "#store/window";
import { DownloadCloud } from "lucide-react";

const Imgfile = () => {
  const { windows } = useWindowStore();
  const data = windows.imgfile?.data || {};

  return (
    <div className="w-full h-full bg-white flex flex-col">
      <div id="window-header" className="flex items-center gap-4">
        <WindowControls target="imgfile" />
        <h3 className="text-sm font-semibold">{data.title || "Image"}</h3>
      </div>

      <div className="flex-1 overflow-auto p-6 flex flex-col items-center justify-start">
        <div className="w-full max-w-4xl bg-white rounded shadow-sm mb-4 flex items-center justify-center">
          {data.img ? (
            <img src={data.img} alt={data.title || "image"} className="object-contain max-h-[70vh] w-full" />
          ) : (
            <div className="p-8 text-gray-500">No image selected</div>
          )}
        </div>

        <div className="w-full max-w-4xl flex items-center justify-between">
          <p className="text-sm text-gray-600">{data.note}</p>
          {data.img && (
            <a href={data.img} download className="btn btn-sm outline flex items-center gap-2">
              <DownloadCloud className="icon" />
              <span>Download</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

const ImgfileWindow = WindowWrapper(Imgfile, "imgfile");

export default ImgfileWindow;
