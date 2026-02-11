import React from 'react';
import Navbar from '../components/Navbar';
import Topnav from '../components/Topnav';
import Carousel from '../components/Carousel';
import Gallerie from '../components/Gallerie';
function Hero () {
    return (
        <div>
            <Topnav/>
            <Navbar/>
            <Carousel/>
            <Gallerie/>
        </div>
    );
}

export default Hero ;