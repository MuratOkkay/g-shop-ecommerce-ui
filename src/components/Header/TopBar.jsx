import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { div } from "motion/react-client";

const TopBar = () => {
  const [dillerAcikMi, setDillerAcikMi] = useState(false);
  const [paralarAcikMi, setParalarAcikMi] = useState(false);

  const [seciliDil, setSeciliDil] = useState("Türkçe");
  const [seciliPara, setSeciliPara] = useState("TRY");

  const dillerRef = useRef(null);
  const paralarRef = useRef(null);

  useEffect(() => {
    const kayitliDil = localStorage.getItem("secilenDil");
    const kayitliPara = localStorage.getItem("secilenPara");

    if (kayitliDil) setSeciliDil(kayitliDil);
    if (kayitliPara) setSeciliPara(kayitliPara);
  }, []);

  useEffect(() => {
    const disariTiklanildiginda = (event) => {
      if (
        dillerRef.current &&
        !dillerRef.current.contains(event.target) &&
        paralarRef.current &&
        !paralarRef.current.contains(event.target)
      ) {
        setDillerAcikMi(false);
        setParalarAcikMi(false);
      }
    };
    document.addEventListener("mousedown", disariTiklanildiginda);
    return () => {
      document.removeEventListener("mousedown", disariTiklanildiginda);
    };
  }, []);

  const dilleriGoster = () => {
    if (paralarAcikMi) {
      setParalarAcikMi(false);
      setDillerAcikMi(true);
    } else {
      setDillerAcikMi(!dillerAcikMi);
    }
  };

  const paralariGoster = () => {
    if (dillerAcikMi) {
      setDillerAcikMi(false);
      setParalarAcikMi(true);
    } else {
      setParalarAcikMi(!paralarAcikMi);
    }
  };

  const diliSec = (dil) => {
    setSeciliDil(dil);
    localStorage.setItem("secilenDil", dil);
  };
  const paraSec = (para) => {
    setSeciliPara(para);
    localStorage.setItem("secilenPara", para);
  };

  return (
    <div className="border-b border-b-gray-200">
      <div className="flex  justify-center container mx-auto md:justify-between items-center px-6 ">
        <div className="md:flex hidden justify-start items-center gap-5 text-sm ">
          <a href="">Hesap</a>
          <a href="">Sipariş Takip</a>
          <a href="">Destek</a>
        </div>
        <div className="flex justify-start items-center  text-sm">
          <div
            ref={dillerRef}
            onClick={dilleriGoster}
            className="flex items-center justify-center gap-1 cursor-pointer relative p-2.5 select-none"
          >
            <img className="size-5" src={`/img/${seciliDil}.png`} alt="" />
            {seciliDil}
            <img className="size-3" src="/img/arrow-down.png" alt="" />
            <AnimatePresence>
              {dillerAcikMi && (
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  className="absolute top-full left-0 border border-gray-200 rounded w-full flex flex-col z-20 bg-white"
                >
                  <span
                    onClick={() => diliSec("Türkçe")}
                    className="px-5 py-1.5 flex justify-center items-center gap-1 hover:bg-gray-200"
                  >
                    <img className="size-5" src="/img/Türkçe.png" alt="" />
                    Türkçe
                  </span>
                  <span
                    onClick={() => diliSec("English")}
                    className="px-5 py-1.5 flex justify-center items-center gap-1 hover:bg-gray-200"
                  >
                    <img className="size-5" src="/img/English.png" alt="" />
                    English
                  </span>
                  <span
                    onClick={() => diliSec("French")}
                    className="px-5 py-1.5 flex justify-center items-center gap-1 hover:bg-gray-200"
                  >
                    <img className="size-5" src="/img/French.png" alt="" />
                    French
                  </span>
                  <span
                    onClick={() => diliSec("Deutsch")}
                    className="px-5 py-1.5 flex justify-center items-center gap-1 hover:bg-gray-200"
                  >
                    <img className="size-5" src="/img/Deutsch.png" alt="" />
                    Deutsch
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <div
            ref={paralarRef}
            onClick={paralariGoster}
            className="flex items-center justify-center gap-1 cursor-pointer relative select-none p-2.5"
          >
            <img className="size-4" src={`/img/${seciliPara}.png`} alt="" />
            {seciliPara}
            <img className="size-3" src="/img/arrow-down.png" alt="" />
            <AnimatePresence>
              {paralarAcikMi && (
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  className="absolute top-full left-0 border border-gray-200 rounded w-full flex flex-col z-20 bg-white"
                >
                  <span
                    onClick={() => paraSec("TRY")}
                    className="px-5 py-1.5 flex justify-center items-center gap-1 hover:bg-gray-200"
                  >
                    <img className="size-4" src="/img/TRY.png" alt="" />
                    TRY
                  </span>
                  <span
                    onClick={() => paraSec("USD")}
                    className="px-5 py-1.5 flex justify-center items-center gap-1 hover:bg-gray-200"
                  >
                    <img className="size-5" src="/img/USD.png" alt="" />
                    USD
                  </span>
                  <span
                    onClick={() => paraSec("EURO")}
                    className="px-5 py-1.5 flex justify-center items-center gap-1 hover:bg-gray-200"
                  >
                    <img className="size-5" src="/img/EURO.png" alt="" />
                    EURO
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
