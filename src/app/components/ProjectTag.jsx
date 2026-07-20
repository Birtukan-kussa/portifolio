import React from "react";

const ProjectTag = ({ name, onClick, isSelected }) => {
  const buttonStyle = isSelected
    ? "text-white border-purple-500"
    : "text-[#ADB7BE] bg-slate-600 hover:border-white";

  return (
    <button
      onClick={() => onClick(name)}
      className={`rounded-full border-2 border-purple-500 px-6 py-3 text-xl cursor-pointer ${buttonStyle}`}
    >
      {name}
    </button>
  );
};

export default ProjectTag;
