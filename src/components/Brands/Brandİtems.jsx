import React from "react";

const Brandİtems = ({ img }) => {
  return (
    <div className="border p-5 border-gray-200 grid place-items-center hover:border-gray-400">
      <img className="w-auto" src={`/img/brand-${img}.png`} alt="" />
    </div>
  );
};

export default Brandİtems;
