import React from 'react'
import './App.css'

function App() {
  return (
    <div className="header">
      <h1>Welcome to Saiganesh Restaurant</h1>
      <nav>
        <a href="#home">Home  </a>
        <a href="#about">  About us  </a>
        <a href="#menu">  Menu  </a>
        <a href="#contact">  Contact us</a>
      </nav>
      <div className="section">
      <h2>About us</h2>
      <p>Saiganesh Restaurant is a family-owned business that has been serving delicious food for over 20 years. We pride ourselves on using fresh ingredients and traditional recipes to create authentic dishes that our customers love.</p>
      </div>
      <div className="menu-section">
        <h2>Menu</h2>
       <ul>
        <li>Chicken Biriyani</li>
        <li>Tapioca with Chicken curry</li>
        <li>Nool porata and Chicken curry</li>
       </ul> 
      </div>
      <div className="footer"></div>
      <footer>Contact info: 2303480303</footer>
    </div>
    
  )
}
export default App
