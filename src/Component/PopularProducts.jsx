import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from './ProductCard.jsx'; // ProductCard কম্পোনেন্ট ইমপোর্ট করুন

// আপনার ছবির পাথ এখানে দিন
import americanoImg from '../../images/1.png';
import blackCoffeeImg from '../../images/2.png';
import espressoImg from '../../images/3.png';
import cappuccinoImg from '../../images/4.png';
import macchiatoImg from '../../images/5.png';
import decafImg from '../../images/6.png';

const products = [
  { id: 1, name: 'Americano Coffee', chef: 'Mr. Matin Paul', price: '890 Taka', img: americanoImg },
  { id: 2, name: 'Black Coffee', chef: 'Mr. Nibra Sweden', price: '890 Taka', img: blackCoffeeImg },
  { id: 3, name: 'Espresso Coffee', chef: 'Mrs. Morisha', price: '890 Taka', img: espressoImg },
  { id: 4, name: 'Cappuccino Coffee', chef: 'Mr. Moruti', price: '890 Taka', img: cappuccinoImg },
  { id: 5, name: 'Macchiato', chef: 'Mr. Moruti', price: '890 Taka', img: macchiatoImg },
  { id: 6, name: 'Decaf Coffee', chef: 'Mr. Moruti', price: '890 Taka', img: decafImg },
];

const PopularProducts = () => {
    return (
    <div className="bg-[#FFF] min-h-screen font-sans p-4 sm:p-8 md:p-12 lg:p-16">
      <div className="relative">
        <header className="text-center">
          <p className="text-lg text-gray-700">--- Sip & Savor ---</p>
          <h1 className="text-5xl font-bold text-[#2a2423] my-4" style={{ fontFamily: "'Rancho', cursive" }}>
            Our Popular Products
          </h1>
         <Link to="/add-coffee" className="bg-[#E3B577] text-white px-6 py-2 rounded-md font-semibold hover:bg-[#d4a06a] transition-colors">
              Add Coffee ☕
          </Link>
        </header>
        
        <div className="absolute  -translate-x-1/2 -translate-y-1/2">
          <img src="../../images/more/4.png" alt="" className="w-full max-w-lg mx-auto" />
        </div>

         <div className="absolute right-1 top-1/2 translate-x-1/7 -translate-y-1/2">
            <img src="../../images/more/5.png" alt="" className=" max-w-lg mx-auto" />
          </div>

        <main className="container mx-auto pt-24">
         


          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {products.map(product => (
              <ProductCard
                key={product.id}
                img={product.img}
                name={product.name}
                chef={product.chef}
                price={product.price}
              />
            ))}
          </div>
        </main>
      </div>
      
      <footer className="text-center mt-16">
        <p className="text-lg text-gray-700">Follow Us Now</p>
      </footer>
    </div>
  );
};

export default PopularProducts;