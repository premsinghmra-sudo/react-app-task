import React,{useState} from 'react'

export default function QuickCounter() {
// hooka ara
const [count, setCount] = useState(0);
// Function to handle incrementing the counter
  const handleIncrement = () => {
    setCount(count + 1);
  };
   // Function to handle decrementing the counter
  const handleDecrement = () => {
    if(count>0){
    setCount(count - 1);
    }
    else{
    alert("Count can't be negative");
  }
  };
  
  // Function to handle resetting the counter
  const handleReset = () => {
    setCount(0);
  };
  return (
    <>
    <div className="card">

  <div className="card-body p-4">
      <h2 className='text-center'>Quick Counter</h2>
    <div className="container d-flex justify-content-center flex-wrap ">
        <h3 className='w-100 text-center mt-2 mb-4'>{count}</h3>
        <button className="btn btn-secondary mx-2" onClick={handleIncrement}>Increment</button>
        <button className="btn btn-primary mx-2" onClick={handleReset}>Reset</button>
        <button className="btn btn-secondary mx-2" onClick={handleDecrement}>Decrement</button>
    </div>
  </div>
</div>
  
    </>
  )
}
