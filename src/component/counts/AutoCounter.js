import React,{useState} from 'react'
var intialValue='';
export default function AutoCounter() {
// hook are used to manage the state in functional components
const [count, setCount] = useState(0);
const [isActive, setIsActive] = useState(false);

// handleStart function to start the auto-increment
let handleStart=()=>{
   setIsActive(true);
intialValue=setInterval(()=>{
    setCount((prevCount) => prevCount + 1);
   }, 500);
   
}
// handleStop function to stop the auto-increment
let handleStop=()=>{ 
    setIsActive(false);
    clearInterval(intialValue);
} 
  return (
    <>
    <div className="card">

  <div className="card-body p-4">
      <h2 className='text-center'>Auto Counter</h2>
    <div className="container d-flex justify-content-center flex-wrap ">
        <h3 className='w-100 text-center mt-2 mb-4'>{count}</h3>
        <button className="btn btn-primary mx-2"disabled={isActive} onClick={handleStart}>Start</button>
        <button className="btn btn-primary mx-2"disabled={!isActive}  onClick={handleStop}>Stop</button>
       
    </div>
  </div>
</div>

    </>
  )
}
