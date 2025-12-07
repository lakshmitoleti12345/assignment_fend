import React, { useState, useContext } from 'react';
import './Navbar.css';
import { assets } from '../../assets/assets';
import { StoreContext } from '../../context/StoreContext';
import { Link } from 'react-router-dom';

const Navbar = ({ setShowLogin }) => {
  const[menu,setMenu]=useState("menu");
  const { getTotalCartItems } = useContext(StoreContext);

  return (
    <div className="navbar">
      <Link to="/" className="navbar-logo">
        A M R U T A M </Link>

      <ul className="navbar-menu">
        <Link to='/' onClick={()=>setMenu("home")}className={menu==="home"?"active":""}>Home</Link>
        <a href="#explore-menu" onClick={()=>setMenu("menu")}className={menu==="menu"?"active":""}>Find Doctors</a>
        <a href="#app-download" onClick={()=>setMenu("mobile-app")}className={menu==="mobile-app"?"active":""}>Lab Tests </a>
        <a href="#footer" onClick={()=>setMenu("contact-us")}className={menu==="contact-us"?"active":""}>Shop</a>
        <a href="#app-download" onClick={()=>setMenu("mobile-app")}className={menu==="mobile-app"?"active":""}>Forum </a>
        <a href="#footer" onClick={()=>setMenu("contact-us")}className={menu==="contact-us"?"active":""}>About Us</a>

      </ul>
<div className="navbar-right">
       <img src={assets.search_icon} alt="" />
       <div className='navbar-seach_icon'>
        <Link to='/cart'><img src={assets.basket_icon} alt="" /></Link>
        <div className={getTotalCartItems()===0?"":"dot"}></div>
       </div>
       <button onClick={()=>setShowLogin(true)}>Sign in</button>
      </div>
    </div>
  )
}

export default Navbar;