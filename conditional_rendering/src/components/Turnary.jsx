import React,{useState} from 'react'

const Turnary = () => {
    const [state,setState]=useState(false)
    function toggle(){
        setState(!state)
    }
  return (
    <>
        <h1>{state? "Welcome to Dashbord":"Please Login"}</h1>  
        <button onClick={toggle}>
            {state? "Logout":"login"}
        </button>
    </>
  )
}

export default Turnary
