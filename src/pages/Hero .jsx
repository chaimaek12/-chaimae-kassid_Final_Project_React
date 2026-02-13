import React from 'react';
import Navbar from '../components/Navbar';
import Topnav from '../components/Topnav';
import Carousel from '../components/Carousel';
import Gallerie from '../components/Gallerie';
import Featured from '../components/Featured';
import Footer from '../components/Footer';
import Beauty from '../components/Beauty';
import Ourblog from '../components/Ourblog';
import Avantfooter from '../components/Avantfooter';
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
             <Avantfooter/>
            <Footer/>
           
        </div>
    );
}

export default Hero ;