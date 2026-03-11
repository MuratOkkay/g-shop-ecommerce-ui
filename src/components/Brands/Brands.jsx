import React from "react";
import Brandİtems from "./Brandİtems";

const Brands = () => {
  return (
    <section className="container mx-auto px-6 mt-10">
      <div className=" grid grid-cols-2 gap-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
        <Brandİtems img="1" />
        <Brandİtems img="2" />
        <Brandİtems img="3" />
        <Brandİtems img="4" />
        <Brandİtems img="5" />
        <Brandİtems img="6" />
        <Brandİtems img="7" />
        <Brandİtems img="8" />
        <Brandİtems img="9" />
        <Brandİtems img="10" />
        <Brandİtems img="11" />
        <Brandİtems img="12" />
      </div>
    </section>
  );
};

export default Brands;
