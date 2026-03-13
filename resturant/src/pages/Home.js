import React from 'react'
import Layout from '../components/Layout/Layout'; 
import { Link } from 'react-router-dom';
import One from '../images/One.jpg.webp';

import '../styles/HomeStyle.css';


const Home = () => {
    return (
        <Layout>
            <div className='home' style={{backgroundImage: `url(${One})`}}>
              <div className='headerContainer'> 
                <h1>Foot Website</h1>
                <p>Best Foot In Pakistan</p>

            <Link to='/menu'>
                <button>
                    Order Now
                </button>
            </Link>

              </div>

            </div>
        </Layout>
    )
}

export default Home
