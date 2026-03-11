import React from "react";

const Servicesİtem = ({ icon, baslik, yazi }) => {
  return (
    <div className="flex items-center gap-5 p-3">
      <img src={`/img/${icon}.png`} alt="" className="xl:scale-110" />
      <div className="text-white">
        <h3 className="font-bold">{baslik}</h3>
        <p className="text-sm">{yazi}</p>
      </div>
    </div>
  );
};

export default Servicesİtem;
