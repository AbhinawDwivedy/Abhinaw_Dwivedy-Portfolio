import React from "react";
import WindowControls from "#components/WindowControlls";
import WindowWrapper from "#hoc/WindowWrapper";
import useWindowStore from "#store/window";

const TextFile = () => {
  const { windows } = useWindowStore();
  const data = windows.txtfile?.data;

  if (!data) return null;

  return (
    <>
      <div id="window-header">
        <WindowControls target="txtfile" />
        <h2>{data.name}</h2>
        {data.subtitle && <p className="text-sm text-gray-500 ml-4">{data.subtitle}</p>}
        {data.image && (
          <img src={data.image} alt={data.name} className="w-10 h-10 rounded ml-4 object-cover" />
        )}
      </div>

      <div className="p-4 overflow-y-auto max-h-[60vh]">
        {Array.isArray(data.description) && data.description.map((para, i) => (
          <p key={i} className="mb-3 text-sm leading-relaxed text-gray-800">{para}</p>
        ))}
      </div>
    </>
  );
};

const TextFileWindow = WindowWrapper(TextFile, "txtfile");

export default TextFileWindow;
