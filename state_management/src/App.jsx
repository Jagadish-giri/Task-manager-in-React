import React,{useState} from 'react'

const App = () => {
  const[count,setCount]=useState(0)

  function inc(){
    setCount(count+1)
  }
  function dec(){
    if (count>0){
      setCount(count-1)
    }
  }
  function reset(){
    setCount(0)
  }

  return (
    <div>
      <h1>{count}</h1>
      <button onClick={inc}>Incriment</button>
      <button onClick={dec}>Decriment</button>
      <button onClick={reset}>Reset</button>
    </div>
  )
}

export default App
