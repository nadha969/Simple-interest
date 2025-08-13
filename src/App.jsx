import './App.css'
import { Button, TextField } from '@mui/material'
import Stack from '@mui/material/Stack';
import {  useState } from 'react';

function App() {
 const [amount,setAmount]=useState("")
 const [rate,setRate]=useState("")
 const [year,setYear]=useState("")
 const [interest,setInterest]=useState(0)

 const[isInvalidAmount,setInvalidAmount]=useState(false)
 const[isInvalidRate,setInvalidRate]=useState(false)
 const[isInvalidYear,setInvalidYear]=useState(false)
 console.log(amount,rate,year);
 console.log(isInvalidAmount,isInvalidRate,isInvalidYear);
 

 const validRegExp=/^[0-9]*.?[0-9]+$/
  
 const validateInput=(e)=>{
  const value=e.target.value 
  const name=e.target.name 
  
  

  if(name=='Pamount'){
    setAmount(value)
  }
  else if(name=='interestR'){
    setRate(value)
  }
  else{
    setYear(value)
  }
  if(validRegExp.test(value) || value==""){
  if(name=='Pamount'){
    setInvalidAmount(false)
  }
  else if(name=="interestR"){
    setInvalidRate(false)
  }
  else{
    setInvalidYear(false)
  }
}
else{
  if(name=='Pamount'){
    setInvalidAmount(true)
  }
  else if(name=="interestR"){
    setInvalidRate(true)
  }
  else{
    setInvalidYear(true)
  }
 } 
}
 
const handleCalculate=()=>{
 
   if(amount && rate && year){
     setInterest((parseFloat(amount)*parseFloat(rate)*parseFloat(year))/100)
   }
   else{
    alert("Plese fil the form completely")
   }
}
const handleReset=()=>{
  setAmount("")
  setRate("")
  setYear("")
  setInterest(0)
  setInvalidAmount(false)
  setInvalidRate(false)
  setInvalidYear(false)
}

  return (
    <>
    <div className='bg-dark align-items-center justify-content-center d-flex  flex-column' style={{minHeight:'100vh'}}>
      <div className='bg-light rounded p-5' style={{height:'auto',width:'600px'}}>
         <h1 style={{fontFamily:'Barlow Condensed'}}>Simple Interest Calculator</h1> 
         <p style={{fontFamily:'Barlow Condensed'}}>Calculate Your Simple Interest Easily</p>
         <div className='bg-warning rounded align-items-center justify-content-center d-flex flex-column' style={{width:'500px',height:'170px'}}>
          <h1 className='text-light'> ₹ {interest}</h1>
           <h2 className='text-light' style={{fontFamily:'Barlow Condensed'}}>Total simple Interest</h2>
         </div>
         <form className='my-3'>
          <TextField value={amount} name='Pamount' onChange={(e)=>validateInput(e)} className='w-100 mb-2' id="outlined-basic" label="Amount" variant="outlined" />
          {isInvalidAmount && 
          <p className='text-danger fw-bold'> Invalid Amount</p>
          }
          <TextField value={rate} name='interestR' onChange={(e)=>validateInput(e)} className='w-100 mb-2' id="outlined-basic" label="Interest Rate" variant="outlined" />
          {
            isInvalidRate &&
            <p className='text-danger fw-bold'>
              Invalid InterestRate
            </p>
          }
          <TextField value={year} name='period' onChange={(e)=>validateInput(e)} className='w-100 mb-2' id="outlined-basic" label="Year" variant="outlined" />  
           {
            isInvalidYear &&
            <p className='text-danger fw-bold'>
              Invalid Year
            </p>
          }
      
           <Stack direction="row" spacing={2}>
            <Button onClick={handleCalculate}  variant="text" className='px-5 py-2 bg-dark text-light'>CALCULATE</Button>
            <Button onClick={handleReset} variant="text" className='px-5 py-2' style={{border:'1px solid black'}}>RESET</Button>
           </Stack>

         </form>
      </div>
    </div>
    </>
  )
}

export default App
