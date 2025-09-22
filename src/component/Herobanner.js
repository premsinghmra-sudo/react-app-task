import React,{useState,useEffect} from 'react'
import Style from './hero.module.css';

export default function Herobanner() {
  let image =['https://demo.htmlcodex.com/3422/life-insurance-website-template/img/blog-1.png',
'https://demo.htmlcodex.com/3422/life-insurance-website-template/img/blog-2.png',
'https://demo.htmlcodex.com/3422/life-insurance-website-template/img/blog-3.png',
'https://demo.htmlcodex.com/3422/life-insurance-website-template/img/blog-4.png',
'https://demo.htmlcodex.com/3422/life-insurance-website-template/img/blog-2.png',]
    const[imagesilde, setImagesilde]=useState(0);
    useEffect(()=>{
        const interval = setInterval(() => {
           setImagesilde((cv)=>{
            //console.log("cv===>", cv);
            if(cv < image.length - 1){
                return cv + 1;
            }else{
                return 0;
            }
           })
        }, 3000);
       // console.log(interval);
       
        return () => clearInterval(interval);
    },[])
  return (
    <>
    <div className="container">
      <div className="row">
        <div className="col-md-6">
        <h2 className='my-4'>Kate Winslet</h2>
        <p>15
Years
of working experience as a web designer & developer</p>
        </div>
         <div className="col-md-6 position-relative">
          <div className='imagesection'>
        <div className='slider'>
            {
               console.log("imagesilde===>", imagesilde)
            }
            {
                image.map((cv,idx)=>{
                  //  console.log("idx===>", idx)
                  return(<img src={cv} key={idx} className={`${Style.slide} ${imagesilde === idx ? Style.active :"" }`} alt="..."  /> )
                  
             })
            }
            
        </div>
      </div>
        </div>
      </div>
    </div>
    
    </>
  )
}
