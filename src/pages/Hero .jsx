import React from 'react';
import Navbar from '../components/Navbar';
import Topnav from '../components/Topnav';
import Carousel from '../components/Carousel';
import Gallerie from '../components/Gallerie';
import Featured from '../components/Featured';
import Footer from '../components/Footer';
function Hero () {
    return (
        <div>
            <Topnav/>
            <Navbar/>
            <Carousel/>
            <Gallerie/>
            <Featured/>
            <Footer/>
        </div>
    );
}

export default Hero ;