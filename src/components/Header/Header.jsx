import React from 'react'
import './Header.css'
const Header = () => {
  return (
    <div className='header'>
      <div className="search-wrapper">
  <div className="search-container">
    <input
      type="text"
      className="search-input"
      placeholder="Search for products..."
    />
    <button className="search-btn">Search</button>
  </div>
</div>


    </div>
  )
}

export default Header
