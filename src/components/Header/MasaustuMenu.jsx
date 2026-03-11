import React, { useEffect, useRef, useState } from "react";
import Profilİtem from "./Profilİtem";
import { AnimatePresence, motion } from "motion/react";
import Favoriİtem from "./Favoriİtem";
import MenuItem from "./MenuItem";

const MasaustuMenu = () => {
  const [profilAcikMi, setProfilAcikMi] = useState(false);
  const [favorilerAcikMi, setFavorilerAcikMi] = useState(false);
  const [sepetAcikMi, setSepetAcikMi] = useState(false);
  const [kategorilerAcikMi, setKategorilerAcikMi] = useState(false);

  const profilRef = useRef(null);
  const favorilerRef = useRef(null);
  const sepetRef = useRef(null);
  const kategoriRef = useRef(null);

  const profilAc = () => {
    if (favorilerAcikMi || sepetAcikMi || kategorilerAcikMi) {
      setFavorilerAcikMi(false);
      setSepetAcikMi(false);
      setKategorilerAcikMi(false);
      setProfilAcikMi(true);
    } else {
      setProfilAcikMi(!profilAcikMi);
    }
  };
  const favorilerAc = () => {
    if (profilAcikMi || sepetAcikMi || kategorilerAcikMi) {
      setProfilAcikMi(false);
      setSepetAcikMi(false);
      setKategorilerAcikMi(false);
      setFavorilerAcikMi(true);
    } else {
      setFavorilerAcikMi(!favorilerAcikMi);
    }
  };

  const sepetiAc = () => {
    if (profilAcikMi || favorilerAcikMi || kategorilerAcikMi) {
      setFavorilerAcikMi(false);
      setProfilAcikMi(false);
      setKategorilerAcikMi(false);
      setSepetAcikMi(true);
    } else {
      setSepetAcikMi(!sepetAcikMi);
    }
  };

  const kategoriAc = () => {
    if (profilAcikMi || favorilerAcikMi || sepetAcikMi) {
      setFavorilerAcikMi(false);
      setProfilAcikMi(false);
      setSepetAcikMi(false);
      setKategorilerAcikMi(true);
    } else {
      setKategorilerAcikMi(!kategorilerAcikMi);
    }
  };

  useEffect(() => {
    const sayfaTiklanildiğinda = (event) => {
      if (
        profilRef.current &&
        !profilRef.current.contains(event.target) &&
        favorilerRef.current &&
        !favorilerRef.current.contains(event.target) &&
        sepetRef.current &&
        !sepetRef.current.contains(event.target) &&
        kategoriRef.current &&
        !kategoriRef.current.contains(event.target)
      ) {
        setProfilAcikMi(false);
        setFavorilerAcikMi(false);
        setSepetAcikMi(false);
        setKategorilerAcikMi(false);
      }
    };
    if (profilAcikMi || favorilerAcikMi || sepetAcikMi || kategorilerAcikMi) {
      document.addEventListener("mousedown", sayfaTiklanildiğinda);
    }
  }, [profilAcikMi, favorilerAcikMi, sepetAcikMi, kategorilerAcikMi]);

  return (
    <div className="w-full mt-5">
      <div className="flex container mx-auto px-6 items-center justify-between w-full">
        <a href="/">
          <img src="/img/logo.png" alt="" />
        </a>
        <div className="w-1/2 flex justify-center relative">
          <input
            type="text"
            placeholder="Ürün Ara..."
            className="border py-2 px-4 w-full  border-gray-300 pr-28 outline-0"
          />
          <button className="border border-transparent font-medium cursor-pointer bg-[#fdb2bb] bg-pri absolute top-0 right-0 py-2 px-8">
            Ara
          </button>
        </div>
        <div className="flex items-center justify-center gap-5">
          <div ref={profilRef} className="relative select-none">
            <img
              onClick={profilAc}
              className="size-6 cursor-pointer"
              src="/img/profile.png"
              alt=""
            />
            <AnimatePresence>
              {profilAcikMi && (
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  className="absolute left -left-26 mt-2 p-2 top-full w-[200px] bg-white border border-gray-200 pt-4 border-t-3 border-t-[#fdb2bb] flex flex-col z-20"
                >
                  <Profilİtem yazi={"Bilgilerim"} icon={"profile"} />
                  <Profilİtem yazi={"Tüm Siparişlerim"} icon={"orders"} />
                  <Profilİtem yazi={"Değerlendirmelerim"} icon={"review"} />
                  <Profilİtem yazi={"İndirim Kuponlarım"} icon={"discount"} />
                  <Profilİtem yazi={"Çıkış Yap"} icon={"exit"} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <div ref={favorilerRef} className="relative select-none">
            <img
              onClick={favorilerAc}
              className="size-6 cursor-pointer"
              src="/img/hearth.png"
              alt=""
            />
            <span className="absolute text-xs bg w-4 h-4 bg-[#fdb2bb] rounded-full text-color flex justify-center items-center -right-3 -top-2.5">
              0
            </span>
            <AnimatePresence>
              {favorilerAcikMi && (
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  className="absolute -left-48 mt-2 p-2 top-full w-[280px] bg-white border border-gray-200 pt-4 border-t-3 border-t-[#fdb2bb] flex flex-col z-20"
                >
                  <Favoriİtem />
                  <Favoriİtem />
                  <Favoriİtem />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <div ref={sepetRef} className="relative select-none">
            <img
              onClick={sepetiAc}
              className="size-6 cursor-pointer"
              src="/img/shopping-bag.png"
              alt=""
            />
            <span className="absolute text-xs bg w-4 h-4 bg-[#fdb2bb] rounded-full text-color flex justify-center items-center -right-3 -top-2.5">
              0
            </span>

            <AnimatePresence>
              {sepetAcikMi && (
                <>
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    className="absolute -left-60 mt-2 p-2 top-full w-[280px] bg-white border border-gray-200 pt-4 border-t-3 border-t-[#fdb2bb] flex flex-col z-20"
                  >
                    <div>
                      <Favoriİtem />
                      <Favoriİtem />
                      <Favoriİtem />
                    </div>
                    <div className="p-2 h-full w-full flex justify-between bg-[#fdb2bb]">
                      Toplam: <span className="text-[#8d0112]">1500 TL</span>
                    </div>
                    <button className="w-full p-3 mt-2 cursor-pointer rounded-md hover:bg-[#df6a87] transition-colors bg-[#a03845]">
                      Sepete Git
                    </button>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div className="bg-[#fdb2bb] mt-4  w-full">
        <div className=" container mx-auto flex  justify-between items-center gap-1  pt-1">
          <div className="flex">
            <div
              ref={kategoriRef}
              onClick={kategoriAc}
              className="bg-white flex justify-center gap-2 items-center px-10 rounded-t-2xl py-3 cursor-pointer select-none relative"
            >
              <img className="mr-1 w-4" src="/img/category.png" alt="" />
              Tüm Kategoriler
              <img className="size-4" src="/img/arrow-down.png" alt="" />
              <animatePresence>
                {kategorilerAcikMi && (
                  <motion.div
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    className="absolute bg-white top-full left-0 w-full border border-gray-200 p-3 z-20"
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
              </animatePresence>
            </div>
            <a className="p-3" href="/">
              Ana Sayfa
            </a>
            <a className="p-3" href="/">
              Hakkımızda
            </a>
            <a className="p-3" href="/">
              Bloglar
            </a>
            <a className="p-3" href="/">
              Sipariş Takip
            </a>
            <a className="p-3" href="/">
              İletişim
            </a>
          </div>
          <div className="flex justify-center  items-center px-10  py-2 mb-1 bg-[#222] text-white cursor-pointer">
            Satıcı Ol
          </div>
        </div>
      </div>
    </div>
  );
};

export default MasaustuMenu;
