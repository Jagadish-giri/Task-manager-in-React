import React from "react";

const Productcard=()=>{
    console.log(Props);
    return(
        <>
            <div className="card">
                <img src={props.productImage}
                height={"200px"}
                width={"200px"}
                alt="" />
                <h1>Name:{props.productName}</h1>
                <h3>Price:{props.productPrice}</h3>
                <button>Buy Now</button>
            </div>
        </>
    )
}
export default Productcard