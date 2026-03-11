import React from "react";

const MenuItem = ({ icon, yazi }) => {
  return (
    <div className="text-sm py-2 flex items-center justify-between">
      <div className="flex justify-center items-center gap-2">
        <img className="size-5" src={`/img/${icon}.png`} alt="" />
        {yazi}
      </div>
      <img className="size-4" src="/img/arrow-right.png" alt="" />
    </div>
  );
};

export default MenuItem;
