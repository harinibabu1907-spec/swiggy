import React from 'react'
import './Nav.css';
import logoo from '../images/logoo.jpg';
import profile from '../images/profile.svg';

const nav = () => {
  return (
    <div>
    <section className='nav1'>
    <ul className='list'>
     <li><img src={logoo}/></li>
     <li>Home</li>
     <li>Gift</li>
     <li>Order</li>
     <li>Pay</li>
     <li>Store</li>
     <li>Corporate Gifting</li>
     <li className='form'>
        <input  type="search" placeholder="Search" aria-label="Search"/>
        <button type="submit">Search</button>
     </li>
     <li><img src={profile}/></li>
    </ul>
       </section>


    </div>
  )
}

export default nav
