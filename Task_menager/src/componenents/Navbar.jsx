import React from 'react'

const Navbar = () => {
  return (
    <>
      <div className='nav'>
        <div className="logoblok">
          <img src="https://static.vecteezy.com/system/resources/previews/020/975/669/non_2x/samsung-logo-samsung-icon-transparent-free-png.png" height={"200px"} width={"200px"} alt="SAMSUNG" />
        </div>
        <div className="menublok">
          <h2>Home</h2>
          <a href=""><h2>🛒</h2></a>
          <a href=""><b><h1>⁞</h1></b></a>
        </div>
      </div>
    </>
  )
}

export default Navbar
