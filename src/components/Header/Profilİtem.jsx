import React from "react";

const Profilİtem = ({ yazi, icon }) => {
  return (
    <span className="p-2 cursor-pointer hover:underline flex justify-start items-center gap-1.5 text-sm">
      <img className="size-3 cursor-pointer" src={`/img/${icon}.png`} alt="" />
      {yazi}
    </span>
  );
};

export default Profilİtem;
