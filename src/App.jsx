import React, { useState } from 'react'

const App = () => {
  const [name, setName] = useState('')
  const [url, setUrl] = useState('')
  const [role, setRole] = useState('')
  const [desc, setDesc] = useState('')

  const localdata=JSON.parse(localStorage.getItem('all-users')) || []

  const [allusers, setAllusers] = useState(localdata)
  const buttonHandler=(e)=>{
    e.preventDefault();
    // setAllusers([...allusers,{url,name,role,desc}])
    const olduser=[...allusers]
    olduser.push({name,url,role,desc})
    setAllusers(olduser)

    localStorage.setItem("all-users",JSON.stringify(olduser))
    setName('')
    setUrl('')
    setRole('')
    setDesc('')



    
    


  }
  const deleteHandler=(idx)=>{
    const copyusers=[...allusers]
    copyusers.splice(idx,1)
    setAllusers(copyusers)
    localStorage.setItem("all-users",JSON.stringify(copyusers))
  }
  return (
    <div className='h-screen bg-black text-white overflow-x-hidden no-scrollbar'>
      <form
      onSubmit={(e)=>{
        buttonHandler(e)
      }}
      className='pt-3 pl-4'>
        <input
        required
        value={name}
        onChange={(e)=>{
          setName(e.target.value)
        }}
        type="text" placeholder='Enter Name..' className='border-2 w-180 px-3 py-2 m-2 text-2xl' />
        <input
        value={url}
        onChange={(e)=>{
          setUrl(e.target.value)

        }}
        required
        type="text" placeholder='Enter image url..' className='border-2 w-180 px-3 py-2 m-2 text-2xl' />
        <input
        required
        value={role}
        onChange={(e)=>{
          setRole(e.target.value)
        }}
        type="text" placeholder='Enter Role..' className='border-2 w-180 px-3 py-2 m-2 text-2xl' />
        <input
        required
        value={desc}
        onChange={(e)=>{
          setDesc(e.target.value)
        }}
        type="text" placeholder='Enter Description..' className='border-2 w-180 px-3 py-2 m-2 text-2xl' />
        <button className='border-2 px-3 py-2 text-2xl w-350 ml-10 bg-emerald-400 rounded-xl font-medium cursor-pointer active:scale-95 text-black p-3 mt-4'>Create user</button>
      </form>

      <div className='flex flex-wrap'>
        {allusers.map(function(elem,idx){
        return <div className='h-60 m-5 rounded w-50 bg-white text-black flex flex-col items-center justify-between py-5 ' key={idx}>
          <img className='h-15 w-15 rounded-full object-cover object-center' src={elem.url} alt="" />
          <h2 className='capitalize font-semibold text-gray-500 text-xl'>{elem.name}</h2>
          <h6 className='text-blue-400 font-normal text-base capitalize'>{elem.role}</h6>
          <p>{elem.desc}</p>
          <button
          onClick={()=>{
            deleteHandler(idx)
          }}
          className='bg-red-500 font-medium cursor-pointer px-3 py-1 rounded active:scale-95  text-white'>Remove</button>
        </div>
        
      })}
      </div>
      
    </div>
  )
}

export default App
