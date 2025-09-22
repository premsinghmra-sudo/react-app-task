import React, { useState } from 'react'

export default function TextForm(prop) {
// Hooks Are Here
const[text,setText]=useState("Example textarea");


let handleChange=(e)=>{
    setText(e.target.value)
  }
// uppercase function
let handleUpClick=()=>{
  let newText=text.toUpperCase();
  setText(newText)
}
// lowercase function 
let handleLoClick=()=>{
  let newText=text.toLowerCase();
  setText(newText)
}
// clear text function
let handleClearClick=()=>{
  let newText='';
  setText(newText)
}
// copy text function
let handleCopyClick=()=>{
  let text=document.getElementById("mybox");
  text.select();
  navigator.clipboard.writeText(text.value);
  //alert("copied the text"+text.value)
}

// remove extra space function
let handleExtraSpace=()=>{
  let newText=text.split(/[ ]+/);
  setText(newText.join(" "))
}
  return (
    <>
    <h2 className='text-center'>{prop.tittle}</h2>
  <form className='my-box'>
   <div className="mb-3">
      <label htmlFor="exampleFormControlTextarea1" className="form-label">Example textarea</label>
      <textarea className="form-control" placeholder='Example textarea' value={text} id="mybox" rows={3} onChange={handleChange} />
    </div>
    <div className=" my-btn ">
      <button type="button" className="btn btn-secondary me-2" onClick={handleUpClick}>Convert to Uppercase</button>
      <button type="button" className="btn btn-secondary me-2" onClick={handleLoClick}>Convert to Lowercase</button>
      <button type="button" className="btn btn-secondary me-2" onClick={handleClearClick}>Clear Text</button>
      <button type="button" className="btn btn-secondary me-2" onClick={handleCopyClick}>Copy Text</button>
      <button type="button" className="btn btn-secondary me-2" onClick={handleExtraSpace}>Remove Extra Space</button>
      
    </div>
    </form>
     <div className="mb-3 ">
      <h3>Your text summary</h3>
      <p><strong>{text.split("").length} </strong>words and <strong>{text.length} </strong>characters</p>
      <p><strong>{0.008 *text.split('').length}</strong> minutes read</p>
      <h3>Preview</h3>
      <p>{text}</p>
     </div>

    </>
  )
}
