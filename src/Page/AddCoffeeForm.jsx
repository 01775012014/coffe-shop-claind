import React from 'react';
import { FaArrowLeft } from 'react-icons/fa';

const AddCoffeeForm = () => {
  return (
    <div 
      className="bg-cover bg-center bg-no-repeat p-4 sm:p-8 md:p-16 lg:p-24 min-h-screen"
      style={{ backgroundImage: `url('../../images/more/11.png')` }}
    >
      <div className="container mx-auto max-w-5xl">
        {/* Back to Home Link */}
        <a 
          href="#" 
          className="inline-flex items-center gap-2 text-xl font-semibold text-[#374151] hover:text-[#D2B48C] transition-colors"
          style={{ fontFamily: "'Rancho', cursive" }}
        >
          <FaArrowLeft />
          Back to home
        </a>

        {/* Form Container */}
        <div className="bg-[#F4F3F0] p-8 md:p-16 mt-8 rounded-lg shadow-md">
          <header className="text-center mb-8">
            <h1 
              className="text-4xl text-[#374151] font-bold mb-4"
              style={{ fontFamily: "'Rancho', cursive" }}
            >
              Add New Coffee
            </h1>
            <p className="text-gray-500 max-w-2xl mx-auto">
              It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using Content here.
            </p>
          </header>

          {/* Form */}
          <form>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-lg font-semibold text-gray-700 mb-2">Name</label>
                <input type="text" id="name" name="name" placeholder="Enter coffee name" className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#D2B48C]" />
              </div>

              {/* Chef */}
              <div>
                <label htmlFor="chef" className="block text-lg font-semibold text-gray-700 mb-2">Chef</label>
                <input type="text" id="chef" name="chef" placeholder="Enter coffee chef" className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#D2B48C]" />
              </div>

              {/* Supplier */}
              <div>
                <label htmlFor="supplier" className="block text-lg font-semibold text-gray-700 mb-2">Supplier</label>
                <input type="text" id="supplier" name="supplier" placeholder="Enter coffee supplier" className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#D2B48C]" />
              </div>

              {/* Taste */}
              <div>
                <label htmlFor="taste" className="block text-lg font-semibold text-gray-700 mb-2">Taste</label>
                <input type="text" id="taste" name="taste" placeholder="Enter coffee taste" className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#D2B48C]" />
              </div>

              {/* Category */}
              <div>
                <label htmlFor="category" className="block text-lg font-semibold text-gray-700 mb-2">Category</label>
                <input type="text" id="category" name="category" placeholder="Enter coffee category" className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#D2B48C]" />
              </div>

              {/* Details */}
              <div>
                <label htmlFor="details" className="block text-lg font-semibold text-gray-700 mb-2">Details</label>
                <input type="text" id="details" name="details" placeholder="Enter coffee details" className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#D2B48C]" />
              </div>

              {/* Photo URL */}
              <div className="md:col-span-2">
                <label htmlFor="photo" className="block text-lg font-semibold text-gray-700 mb-2">Photo</label>
                <input type="text" id="photo" name="photo" placeholder="Enter photo URL" className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#D2B48C]" />
              </div>
            </div>

            {/* Submit Button */}
            <button 
              type="submit" 
              className="w-full mt-6 bg-[#D2B48C] text-[#331A15] text-xl font-bold py-3 rounded-md border-2 border-[#331A15] hover:bg-[#c7a77d] transition-colors"
              style={{ fontFamily: "'Rancho', cursive" }}
            >
              Add Coffee
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddCoffeeForm;