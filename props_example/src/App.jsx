import React from "react";
import Productcard from './components/Productcard'
const App=()=>{
  return(
    <>
      <center><h1>Products</h1></center>
      <div className="container">
        <productCard 
          productNmae={"Shoes"}
          productPrice={3000}
          productImage={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLWd49x6wmZqPpdzEesg0pWMT45FqjY5gpAyITwTuxKA&s"}
        />
      </div>
    </>
  )
}
export default App