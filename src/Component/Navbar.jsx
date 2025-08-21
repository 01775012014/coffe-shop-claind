import React from 'react';

const Navbar = () => {
    return (
        <div className="relative">
            <img className="h-14 w-full" src="../../images/more/15.jpg" alt="" />
            <div className='absolute inset-0 flex items-center justify-center'>
                <div className='flex items-center'>
                    <img className="h-16" src="../../images/more/logo1.png" alt="" />
                    <h1 className='text-4xl'>Espresso Emporium</h1>
                </div>
            </div>
        </div>
    );
};

export default Navbar;