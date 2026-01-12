import React, { useState } from 'react'

const App = () => {

  const [head, sethead] = useState('')
  const [data, setdata] = useState('')

  const [task, settask] = useState([])
 const submitHandler = (e)=>{

  e.preventDefault();

let copytask = [...task]
copytask.push({head,data})
settask(copytask) 



  sethead('')
  setdata('')
 }
 const deleteNote = (idx)=>{
 
  const copytask = [...task];
  copytask.splice(idx,1)
  settask(copytask)
  
 }


  return (
    <div className='bg-gray-700 h-screen lg:flex  text-white '>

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
    <button className='bg-gray-300 active:bg-gray-500 text-black px-4  font-medium py-5 rounded outline-none'>Add Task</button>

   </form>
   <div className=' lg:w-1/2 lg:border-l-2 bg-gray-800 p-10'>
   <h1 className='text-4xl font-bold '>Recent Notes</h1>
   <div id='top' className='flex  flex-wrap gap-5 items-start justify-start h-full mt-5 overflow-auto'>
    {task.map(function(elem , idx){

      return  <div key={idx} id="recent" className='flex justify-between flex-col items-start relative h-50 w-50 rounded-xl bg-cover overflow-auto bg-[url("https://imgs.search.brave.com/pCoCe5YPIJki9c8Eu94uAF4g55o-BawHsAQTImhJCok/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMzcv/MTUyLzY3MS9zbWFs/bC9zdGlja3ktbm90/ZS1wYXBlci1iYWNr/Z3JvdW5kLWZyZWUt/cG5nLnBuZw")] pt-9 pb-5 px-4 text-black'>
       <div>
          <h3 className='leading-tight text-xl  capitalize font-bold'>{elem.head}</h3>
        <p className='mt-2 leading-tight font-semibold text-xs text-gray-500'>{elem.data}</p>
       </div>
       <button onClick={(idx)=>{
           deleteNote(idx)
       }} className='w-full cursor-pointer active:scale-95 bg-red-500 text-white py-2 text-sm rounded font-black'>Delete </button>
        </div>
    })}
       
   </div>
   </div>
    </div>
  )
}

export default App
