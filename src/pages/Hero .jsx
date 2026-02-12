import React from 'react';
import Navbar from '../components/Navbar';
import Topnav from '../components/Topnav';
import Carousel from '../components/Carousel';
import Gallerie from '../components/Gallerie';
import Featured from '../components/Featured';
import Footer from '../components/Footer';
import Beauty from '../components/Beauty';
import Ourblog from '../components/Ourblog';
function Hero () {
    return (
        <div>
            <Topnav/>
            <Navbar/>
            <Carousel/>
            <Gallerie/>
            <Featured/>
             <Beauty/>
             <Ourblog/>
            <Footer/>
           
        </div>
    );
}

export default Hero ;