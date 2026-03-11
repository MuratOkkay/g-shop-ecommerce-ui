import { AnimatePresence, motion } from "motion/react";
import { menu } from "motion/react-client";
import React from "react";
import MobilMenu from "./MobilMenu";
import MasaustuMenu from "./MasaustuMenu";

const MiddleBar = () => {
  return (
    <>
      <nav className="lg:hidden">
        <MobilMenu />
      </nav>

      <nav className="hidden lg:flex">
        <MasaustuMenu />
      </nav>
    </>
  );
};

export default MiddleBar;
