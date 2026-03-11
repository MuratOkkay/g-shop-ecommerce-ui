import React, { useState } from "react";
import Productİtem from "./Productİtem";
import { ProductList } from "../../constants/ProductList";

const TrendProducts = () => {
  const trendProducts = ProductList.filter(
    (product) => product.tur === "Trend"
  );
  return (
    <section className="container mx-auto px-6 mt-10">
      <div>
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-xl 2xl:text-lg">Trend Ürünler</h3>
          <span className="text-sm text-black flex items-center justify-center cursor-pointer gap-1">
            Daha Fazla
            <img className="w-3.5 oyna" src="/img/arrow-right.png" alt="" />
          </span>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4  gap-5">
          {trendProducts.map((product) => (
            <Productİtem
              resim={product.img}
              baslik={product.baslik}
              eskiFiyat={product.eskiFiyat}
              yeniFiyat={product.yeniFiyat}
              key={product.id}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrendProducts;
