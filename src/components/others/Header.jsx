import React from 'react'

const Header = () => {
  return (
    <div>
      <div className='flex justify-between items-center'>
          <h1 className=' text-2xl'>Hello <br></br><span className='text-5xl font-bold'>Mehak </span>👋🏻 </h1>
        <button className='bg-red-600 text-white rounded px-6 focus:bg-red-900 py-2 text-lg font-medium' >Log Out</button>
      </div>
    </div>
  )
}

export default Header