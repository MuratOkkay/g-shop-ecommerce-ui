import React from "react";

const Bannerİtem = ({ yazi, kategori, img, renk }) => {
  return (
    <div
      className={`flex justify-center items-center w-full h-[500px] md:h-[600px]  relative myBannerItem`}
      style={{ backgroundColor: renk }}
    >
      <img
        className="w-full h-full object-cover myBannerImg"
        src={`/img/${img}.png`}
        alt=""
      />
      <div className="absolute bottom-0 left-0 p-5 bg-white opacity-80 w-3/4 h-2/5 flex flex-col justify-around items-start gap-2">
        <span className="py-1.5 px-3 rounded-full text-sm text-white bg-black  xl:text-lg">
          {kategori}
        </span>
        <h3 className="text-2xl xl:text-3xl font-bold"> {yazi}</h3>
        <a
          className="p-1 rounded xl:text-base lg:p-2 cursor-pointer bg-red-300"
          href="#"
        >
          Hemen Al
        </a>
      </div>
    </div>
  );
};

export default Bannerİtem;
