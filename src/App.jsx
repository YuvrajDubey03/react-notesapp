import React, { useState } from 'react'

const App = () => {

  const [head, sethead] = useState('')
  const [data, setdata] = useState('')
 const submitHandler = (e)=>{
  e.preventDefault();
  console.log("TITLE :" , head ,"DEATAILS :",data)
  sethead('')
  setdata('')
 }

  return (
    <div className='bg-gray-500 h-screen lg:flex  text-white '>

   <form onSubmit={(e)=>{
    submitHandler(e)
   }} className='flex flex-col lg:w-1/2  gap-5  item-start p-10 ' >
       <h1 className='text-4xl font-bold '>Add Notes</h1>
    
    {/* heading for notes */}
     <input value={head} onChange={(e)=>{
      sethead(e.target.value)
     }} className=' boder-2 font-medium rounded px-5 py-2 outline-none bg-gray-600'type="text"placeholder='Enter Title ' />
   
   {/* details for notes */}
    <textarea value={data} onChange={(e)=>{
      setdata(e.target.value)
    }} className=' boder-2 h-35  font-medium rounded px-5 py-2 outline-none bg-gray-600' placeholder='Enter Details'></textarea>
    
    {/* add task button */}
    <button className='bg-white text-black px-4  font-medium py-5 rounded outline-none'>Add Task</button>

   </form>
   <div className=' lg:w-1/2 lg:border-l-2 bg-gray-800 p-10'>
   <h1 className='text-4xl font-bold '>Recent Notes</h1>
   <div className='flex  flex-wrap gap-5  h-full mt-5 overflow-auto'>
     <div className='h-50 w-50 rounded-2xl bg-white ' ></div>
       <div className='h-50 w-50 rounded-2xl bg-white' ></div>
       
   </div>
   </div>
    </div>
  )
}

export default App
