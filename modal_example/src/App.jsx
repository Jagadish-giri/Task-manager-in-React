import React,{useState} from 'react'
import Modal from './components/Modal'

const App = () => {
  const [state,setState]=useState(false)
  function open(){
    setState(true)
  }
  return (
    <>
        <center><h1>Welcome to Home Page</h1></center>
        <button onClick={open}>Signup</button>
        {state && <Modal setState={setState}/>}
    </>
  )
}

export default App
