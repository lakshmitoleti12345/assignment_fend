import React from 'react'
import './Footer.css'
import { assets } from '/src/assets/assets'

const Footer = () => {
  return (
    <div className='footer' id='footer'>

      <div className="footer-content">

        {/* LEFT SECTION */}
        <div className="footer-content-left">
          <h2>GET IN TOUCH</h2>
          <ul>
            <li>+91-9713171999</li>
            <li>support@amrutam.global</li>
            <p>Amrutam Pharmaceuticals PVT Ltd,
                <li>Chitragupt ganj , Nai Sadak, Lashkar,</li>
                <li>Gwalior -474001</li>
            </p>
          </ul>
        </div>

        {/* CENTER SECTION */}
        <div className="footer-content-center">
          <h2>COMPANY</h2>
          <ul>
            <li>Home</li>
            <li>About us</li>
            <li>Delivery</li>
            <li>Privacy policy</li>
          </ul>
        </div>

        {/* RIGHT SECTION */}
        <div className="footer-content-right">
          <h2>INFORMATION</h2>
          <ul>
            <li>About us</li>
            <li>Terms & Conditions</li>
            <li>Privacy Policy</li>
            <li>Privacy Policy for Mobile</li>
            <li>Shipping & Returns</li>
            <li>International Delivery</li>
            <li>For Business, Hotels & Resorts</li>
          </ul>
        </div>

      </div>

      {/* SOCIAL ICONS */}
      <div className="footer-social-icons">
        <img src={assets.facebook_icon} alt="facebook" />
        <img src={assets.twitter_icon} alt="twitter" />
        <img src={assets.linkedin_icon} alt="linkedin" />
      </div>

      <hr />

    </div>
  )
}

export default Footer
