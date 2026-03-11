import React from "react";
import Bannerİtem from "./Bannerİtem";

const Banners = () => {
  return (
    <section className="container mx-auto px-6 flex flex-col md:flex-row gap-5 mt-10">
      <Bannerİtem
        yazi={"Yeni Tarzları Hemen Keşfet"}
        kategori={"Yeni Gelenler"}
        img={"banner1"}
        renk={"#AEE6EC"}
      />
      <Bannerİtem
        yazi={"Trentleri Yakından Tanı"}
        kategori={"Yeni Gelenler"}
        img={"banner2"}
        renk={"#C96868"}
      />
      <Bannerİtem
        yazi={"Tarzını Kendin Belirle"}
        kategori={"Yeni Gelenler"}
        img={"banner3"}
        renk={"#FFD09B"}
      />
    </section>
  );
};

export default Banners;
