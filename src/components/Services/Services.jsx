import React from "react";
import Servicesİtem from "./Servicesİtem";

const Services = () => {
  return (
    <section className="container mx-auto px-6 mt-10 w-full ">
      <div className="bg-gray-500 bg-[url('/img/service-bg.png')] bg-no-repeat bg-cover bg-center grid md:grid-cols-2 md:p-10 md:gap-5 xl:grid-cols-4">
        <Servicesİtem
          icon={"shipping"}
          baslik={"Ücretsiz Kargo"}
          yazi={"500TL'ye kadar olan siparişlerde"}
        />
        <Servicesİtem
          icon={"return"}
          baslik={"Ücretsiz İade"}
          yazi={"30 Gün içerisinde koşulsuz iade garantisi"}
        />
        <Servicesİtem
          icon={"secure"}
          baslik={"Güvenli Ödeme"}
          yazi={"%100 Güvenli ve Online ödeme kolaylığı"}
        />
        <Servicesİtem
          icon={"best"}
          baslik={"En İyi Kalite"}
          yazi={"Tüm ürünlerde orjinal ürün garantisi"}
        />
      </div>
    </section>
  );
};

export default Services;
