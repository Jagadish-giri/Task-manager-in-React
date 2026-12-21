import React,{useState} from 'react'

const LogicalAnd = () => {
    const [show,setShow]=useState(false)
        function toggle(){
            setShow(!show)
        }
  return (
    <>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6PaMeAkA4dt8t3BCTzY_qV3E38brJ4Bgv9hI_FNCQ3Q&s=10" height={"200px"} width={"200px"} alt="" />
        <h1>Samsong s26 Ultra</h1>
        <h2>Price: 125000/-</h2>
        <button onClick={toggle}>
            {show? "Show less": "Show more"}
        </button>
        {show && <div>
            <h2>Spesification</h2>
            <h3>Snapdragon 8 gen 6</h3>
            <h3>500mp</h3>
            <h3>battery 100000mah</h3>
            <h3>RAM 50GB</h3>
            <h3>10TB</h3>
            <h3>8K HDR IP69 rating</h3>
            </div>
        }
    </>
  )
}

export default LogicalAnd
