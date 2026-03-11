import { AnimatePresence, motion } from "motion/react";
import React, { useState } from "react";

const Productİtem = ({ resim, baslik, eskiFiyat, yeniFiyat }) => {
  const [hoverOlduMu, setHoverOlduMu] = useState(false);

  return (
    <div
      onMouseEnter={() => setHoverOlduMu(true)}
      onMouseLeave={() => setHoverOlduMu(false)}
      className="flex flex-col items-center justify-center mt-5 max-w-[400px] border border-gray-300 p-4 relative "
    >
      <img className="w-full" src={`/img/${resim}`} alt="" />
      <h3 className="mt-2 text-xl font-semibold">{baslik}</h3>
      <div className="flex items-center gap-2">
        <span className="line-through text-sm">{eskiFiyat} TL</span>
        <span className="font-semibold text-red-400"> {yeniFiyat} TL</span>
      </div>

      <AnimatePresence>
        {hoverOlduMu && (
          <>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="p-3 absolute right-6 flex flex-col gap-3 "
            >
              <a className="bg-white p-2 w-8 h-8  rounded cursor-pointer flex items-center justify-center ">
                <img src="/img/resize.png" alt="" />
              </a>
              <a className="bg-white p-2 w-8 h-8  rounded cursor-pointer flex items-center justify-center ">
                <img src="/img/hearth.png" alt="" />
              </a>
              <a className="bg-white p-2 w-8 h-8  rounded cursor-pointer flex items-center justify-center ">
                <img src="/img/share.png" alt="" />
              </a>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="p-3 absolute bottom-20 w-2/3 text-center cursor-pointer bg-[#222222] text-white flex flex-col gap-3"
            >
              <a className="p-3 flex items-center justify-center gap-2">
                <img className="w-6" src="/img/cart2.png" alt="" />
                Sepete Ekle
              </a>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Productİtem;
