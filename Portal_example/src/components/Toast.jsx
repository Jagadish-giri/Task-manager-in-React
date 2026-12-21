import React from 'react'
import ReactDom from "react-dom"

const Toast = (props) => {
  return ReactDom.createPortal(
    <div style={{backgroundColor:"black", color:"white", width:"200px", padding:"5px", borderRadius:"8px", position:"Fixed", right:"10px"}}>
      <h2>{props.message}</h2>
    </div>,
    document.getElementById("portal")
  )
}

export default Toast
