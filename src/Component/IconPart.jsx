import React from 'react';
import Icon1 from "../../images/icons/1.png";       // replace with your uploaded cup icon path
import Icon2 from "../../images/icons/2.png";// replace with your uploaded cup with lid icon path
import icon3 from "../../images/icons/3.png";
import icon4 from "../../images/icons/4.png";

const IconPart = () => {
    return (
    <div className=" mx-auto px-4 py-12 w-full bg-gradient-to-br from-[#f5f1eb] to-[#e8ddd4]">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold bg-gradient-to-r from-[#6f4e37] to-[#8b4513] bg-clip-text text-transparent">
          Our specialty
        </h1>
        <p className="text-lg text-[#6d4c41] opacity-80 mt-2">
          Why our coffee is the perfect choice for you
        </p>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 px-50 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Card 1 */}
        <div className="relative p-8 text-center  transition">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br  flex items-center justify-center">
            <img src={Icon1} alt="cup" className=" h-20" />
          </div>
          <h3 className="text-xl font-semibold text-[#3e2723] mb-3 font-serif">
            Awesome Aroma
          </h3>
          <p className="text-[#6d4c41] opacity-80 leading-relaxed">
            You will definitely be a fan of the design & aroma of your coffee
          </p>
        </div>

        {/* Card 2 */}
        <div className="relative p-8 text-center  transition">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br  flex items-center justify-center">
            <img src={Icon2} alt="cup" className=" h-20" />
          </div>
          <h3 className="text-xl font-semibold text-[#3e2723] mb-3 font-serif">
            High Quality
          </h3>
          <p className="text-[#6d4c41] opacity-80 leading-relaxed">
            We served the coffee to you maintaining the best quality
          </p>
        </div>
        

        {/* Card 3 */}

        <div className="relative p-8 text-center  transition">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br  flex items-center justify-center">
            <img src={icon3} alt="cup" className=" h-20" />
          </div>
          <h3 className="text-xl font-semibold text-[#3e2723] mb-3 font-serif">
            Pure Grades
          </h3>
          <p className="text-[#6d4c41] opacity-80 leading-relaxed">
            The coffee is made of the green coffee beans which you will love
          </p>
        </div>
        

        {/* Card 4 */}
        <div className="relative p-8 text-center  transition">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br  flex items-center justify-center">
            <img src={icon4} alt="cup" className=" h-20" />
          </div>
          <h3 className="text-xl font-semibold text-[#3e2723] mb-3 font-serif">
            Proper Roasting
          </h3>
          <p className="text-[#6d4c41] opacity-80 leading-relaxed">
            Your coffee is brewed by first roasting the green coffee beans
          </p>
        </div>


       
      </div>
    </div>
  );
};

export default IconPart;



