import React from 'react';
import { FaEye, FaPen } from "react-icons/fa";
import { MdDelete } from "react-icons/md";

const ProductCard = ({ img, name, chef, price }) => {
  return (
    <div className="bg-[#F9F5F1] p-6 rounded-lg shadow-md flex items-center justify-between hover:shadow-xl transition-shadow duration-300">
      <div className="flex items-center gap-6">
        <img src={img} alt={name} className="w-28 h-28 object-contain" />
        <div>
          <h3 className="text-xl font-semibold text-[#3B3B3B]">Name: <span className="font-normal">{name}</span></h3>
          <p className="text-gray-600 my-1">Chef: <span className="font-normal">{chef}</span></p>
          <p className="text-gray-800 font-medium">Price: <span className="font-normal">{price}</span></p>
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <button className="bg-[#E3D8CC] p-2 rounded-full text-white hover:bg-[#D4C0A6]">
            <FaEye className="text-xl" />
        </button>
        <button className="bg-[#3C3C3B] p-2 rounded-full text-white hover:bg-[#5a5a5a]">
            <FaPen className="text-xl" />
        </button>
        <button className="bg-[#EA4744] p-2 rounded-full text-white hover:bg-[#e51e1b]">
            <MdDelete className="text-xl" />
        </button>
      </div>
    </div>
  );
};

export default ProductCard;