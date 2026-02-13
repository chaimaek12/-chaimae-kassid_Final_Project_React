import React from 'react';
import Navbar from '../components/Navbar';
import Topnav from '../components/Topnav';
import Footer from '../components/Footer';
import Cardproduct from '../components/Cardproduct';
import Featured from '../components/Featured';



function Blog() {
    return (
        <div>
            <> 

              <Topnav/>
            <Navbar/>
            <div className='flex-col'>

            <Cardproduct/>
            <Featured/>
        
            </div>
        <Footer/>
        </>

        </div>
    );
}

export default Blog;