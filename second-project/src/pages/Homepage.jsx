import React from "react";
import Navbar from "../components/Navbar";
const Homepage=()=>{
    return(
        <>
        <Navbar/>
        <div className="container">
            <div className="hero-section">
                <h1>Welcome to Shopping</h1>
                <button>Shop now</button>
            </div>
        </div>
        <center><h1>Products</h1></center>
        <div className="products">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTBJW5uI6TEhkHrrJzCybsCtLaJeKcx37W5-AnXwWniw&s=10" alt="" />
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTBJW5uI6TEhkHrrJzCybsCtLaJeKcx37W5-AnXwWniw&s=10" alt="" />
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTBJW5uI6TEhkHrrJzCybsCtLaJeKcx37W5-AnXwWniw&s=10" alt="" />
        </div>
        <div className="products">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTBJW5uI6TEhkHrrJzCybsCtLaJeKcx37W5-AnXwWniw&s=10" alt="" />
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTBJW5uI6TEhkHrrJzCybsCtLaJeKcx37W5-AnXwWniw&s=10" alt="" />
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTBJW5uI6TEhkHrrJzCybsCtLaJeKcx37W5-AnXwWniw&s=10" alt="" />
        </div>
        
        </>
    )
}
export default Homepage