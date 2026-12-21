import React,{useState} from 'react'

const Products = () => {
    const[quantity,setQuantity]=useState(1)
    let price=124000

    function inc(){
        setQuantity(quantity+1)
    }
    function dec(){
        if (quantity>1){
            setQuantity(quantity-1)
        }
        
    }
    function buy(){
        alert("Thank you for shoping")
    }
  return (
    <div className='product'>
        <div className="phoneView">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQa0eLzl16rOFRrCsl_rje2ELXHZJt76byqGQOkg9tppA&s=10" height={"250px"} width={"250px"} alt="" />
            <h2><b>Name:</b>Samsung Galaxy S25 Ultra</h2>
            <h2><b>Price:</b>{price}</h2>
            <div className='oper'>
                <button onClick={dec} className='operbtn'>-</button>
                <h2>{quantity}</h2>
                <button onClick={inc} className='operbtn'>+</button>
            </div>
        </div>
        <br/>

        <div className="phoneView">
            <div className='phdetails'>
                <h2><b>Name:</b>Samsung Galaxy S25 Ultra</h2>
                <h2><b>Price:</b>{price}</h2>
                <br />
                <h3><b>Specifications:</b></h3>
                <h4>• 12GB RAM|512 GB ROM</h4>
                <h4>• 17.53 cm(6.9 inch) Quad HD+ Display</h4>
                <h4>• 5000 mAh Battery</h4>
                <h4>• 8 Elite Snapdragon</h4>
            </div>
            <div className='quantityblock'>
                <h3><b>Quantity:</b>{quantity}x{price}</h3>
                <h3><b>Total Price:</b>{quantity*price}</h3>
                <button onClick={buy} id='btn'>Buy</button>
            </div>
            
        </div>
    </div>
  )
}

export default Products
