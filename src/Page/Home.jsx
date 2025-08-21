import React from 'react';
import Banar from '../Component/Banar';
import IconPart from '../Component/IconPart';
import PopularProducts from '../Component/PopularProducts';
import InstagramFeed from '../Component/InstagramFeed';

const Home = () => {
    return (
        <div>
            <Banar/>

            <IconPart/>

            <PopularProducts/>

            <InstagramFeed/>
        </div>
    );
};

export default Home;