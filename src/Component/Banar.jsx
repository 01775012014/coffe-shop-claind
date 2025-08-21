import React from 'react';

const Banar = () => {
    return (
        <div className="relative h-screen">
            {/* Background Image */}
            <div 
                className="absolute inset-0 bg-cover bg-center" 
                style={{ backgroundImage: "url('/images/more/3.png')" }}
            ></div>

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40"></div>

            {/* Content */}
            <div className="relative container mx-auto h-full flex items-center justify-end px-6">
                <div className="w-full md:w-1/2 text-white space-y-6 text-left">
                    <h1 className="text-4xl  md:text-6xl font-bold font-['Rancho'] leading-tight">
                        Would you like a Cup of Delicious Coffee?
                    </h1>
                    <p className="text-lg md:text-xl  text-gray-200">
                        It's coffee time - Sip & Savor - Relaxation in every sip! 
                        Get the nostalgia back!! Your companion of every moment!!! 
                        Enjoy the beautiful moments and make them memorable.
                    </p>
                    <button className="bg-[#E3B577]  hover:bg-[#3b3a3a] text-black px-8 py-3 rounded font-['Rancho'] text-2xl transition-colors shadow-md">
                        Learn More
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Banar;
