import React from 'react';
import Navbar from '../components/Navbar';
import Topnav from '../components/Topnav';
import Footer from '../components/Footer';
import Cardproduct from '../components/Cardproduct';



function Shop() {
    return (
        <div>
            <Topnav/>
            <Navbar/>
            <Cardproduct/>
            <Footer/>
          
        </div>
    );
}

export default Shop;