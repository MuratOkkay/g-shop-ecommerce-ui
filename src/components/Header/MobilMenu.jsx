import { AnimatePresence, motion } from "motion/react";
import { menu } from "motion/react-client";
import React, { useState } from "react";
import MenuItem from "./MenuItem";

const MobilMenu = () => {
  const [menuAcikMi, setMenuAcikMi] = useState(false);
  const [kategoriMiAcik, setKategoriMiAcik] = useState(true);
  const [menuMuAcik, setMenuMuAcik] = useState(false);

  const menuAc = () => {
    setMenuAcikMi(!menuAcikMi);
  };

  return (
    <div className="p-2 flex justify-around items-center relative ">
      <img
        onClick={menuAc}
        className="size-10 cursor-pointer"
        src="/img/menu.png"
        alt=""
      />
      <img src="/img/logo.png" alt="" />
      <div className="relative">
        <span className="absolute text-xs bg w-4 h-4 bg-[#fdb2bb] rounded-full text-color flex justify-center items-center -right-3 -top-2.5">
          0
        </span>
        <img className="size-5" src="/img/shopping-bag.png" alt="" />
      </div>
      <AnimatePresence>
        {menuAcikMi && (
          <>
            <motion.div
              onClick={() => setMenuAcikMi(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="backdrop-blur-xs fixed inset-0 z-10 bg-black/20"
            ></motion.div>
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={"spring"}
              className={`fixed z-20 bg-white left-0 top-0 w-[85vw] h-screen p-5 flex flex-col gap-5`}
            >
              <div className="flex justify-between">
                <div className="flex justify-start w-full gap-5">
                  <img className="size-6" src="/img/profile.png" alt="" />
                  <div className="relative">
                    <span className="absolute text-xs bg w-5 h-5 bg-[#fdb2bb] rounded-full text-color flex justify-center items-center -right-3 -top-2.5">
                      0
                    </span>
                    <img className="size-6" src="/img/hearth.png" alt="" />
                  </div>
                </div>
                <img
                  onClick={() => setMenuAcikMi(false)}
                  className="size-8"
                  src="/img/close.png"
                  alt=""
                />
              </div>
              <div className="flex justify-center items-center relative">
                <input
                  type="text"
                  placeholder="Aradığınız ürün..."
                  className="border border-gray-200 py-1 px-2 w-full pr-14 placeholder:text-sm outline-0"
                />
                <button className="bg-[#fdb2bb] py-1 px-2 border border-[#fdb2bb] absolute right-0 outline-0">
                  Ara
                </button>
              </div>

              <div className="flex gap-2">
                <span
                  onClick={() => {
                    setMenuMuAcik(false);
                    setKategoriMiAcik(true);
                  }}
                  className={`${
                    kategoriMiAcik ? "text-black" : "text-gray-500"
                  }`}
                >
                  Kategoriler
                </span>
                <span>|</span>
                <span
                  onClick={() => {
                    setKategoriMiAcik(false);
                    setMenuMuAcik(true);
                  }}
                  className={`${menuMuAcik ? "text-black" : "text-gray-500"}`}
                >
                  Menü
                </span>
              </div>
              {kategoriMiAcik && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="overflow-auto"
                >
                  <MenuItem icon={"dress"} yazi={"elbise"} />
                  <MenuItem icon={"tshirt"} yazi={"Tişört"} />
                  <MenuItem icon={"shirt"} yazi={"Gömlek"} />
                  <MenuItem icon={"jeans"} yazi={"Kot Pantolon"} />
                  <MenuItem icon={"denim-jacket"} yazi={"Kot Ceket"} />
                  <MenuItem icon={"trousers"} yazi={"Pantolon"} />
                  <MenuItem icon={"coat"} yazi={"Mont"} />
                  <MenuItem icon={"blouse"} yazi={"Bluz"} />
                  <MenuItem icon={"leather-jacket"} yazi={"Ceket"} />
                  <MenuItem icon={"skirt"} yazi={"Etek"} />
                  <MenuItem icon={"jumper"} yazi={"Kazak"} />
                  <MenuItem icon={"hijab"} yazi={"Tesettür"} />
                  <MenuItem icon={"plus"} yazi={"Büyük Beden"} />
                  <MenuItem icon={"coat2"} yazi={"Kaban"} />
                  <MenuItem icon={"cardigan"} yazi={"Hırka"} />
                </motion.div>
              )}
              {menuMuAcik && (
                <div>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="overflow-auto"
                  >
                    <MenuItem icon={"home"} yazi={"Ana Sayfa"} />
                    <MenuItem icon={"about"} yazi={"Hakkımızda"} />
                    <MenuItem icon={"blogs"} yazi={"Bloglars"} />
                    <MenuItem icon={"location"} yazi={"Sipariş Takip"} />
                    <MenuItem icon={"contact"} yazi={"İletişim"} />
                  </motion.div>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MobilMenu;
