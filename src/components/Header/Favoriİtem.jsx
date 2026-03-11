import React from "react";

const Favoriİtem = () => {
  return (
    <div className="flex justify-start items-center gap-3 my-1 shadow">
      <img className="size-15" src="/img/urun1.jpg" alt="" />
      <div className="w-full">
        <h3 className="font-semibold text-md">Ürün BAşlığı</h3>
        <span className="text-sm">500Tl</span>
      </div>
      <img className="size-5 cursor-pointer" src="/img/close.png" alt="" />
    </div>
  );
};

export default Favoriİtem;
