import React from 'react'

const Modal = ({setState}) => {
  return (
    <>
      <div className="overlay">
        <div className="modal">
            <h1>Signup page</h1>
            <input type="text" placeholder='Enter Username..' />
            <br />
            <input type="text" placeholder='enter Email..' />
            <br />
            <input type="text" placeholder='Enter Passwored' />
            <br />
            <div className='buttoncls'>
                <button>Signup</button>
                <button onClick={()=>{setState(false)}}>Cancel</button>
            </div>
            
        </div>
      </div>
    </>
  )
}

export default Modal
