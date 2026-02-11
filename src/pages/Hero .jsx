import React from 'react';
import Navbar from '../components/Navbar';
import Topnav from '../components/Topnav';
import Carousel from '../components/Carousel';
function Hero () {
    return (
        <div>
            <Topnav/>
            <Navbar/>
            <Carousel/>
        </div>
    );
}

export default Hero ;