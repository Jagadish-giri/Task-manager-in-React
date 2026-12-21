import React,{useState} from 'react'
import Toast from './components/Toast'
const App = () => {
  const [state,setState]=useState("")
  function setMessage(){
    setState("Item added to cart")
    setTimeout(()=>{
      setState("")
    },2000)
  }
  return (
    <>
      <button onClick={setMessage}>Add to Cart</button> 
      {state && <Toast message={state}/>}
    </>
  )
}

export default App
