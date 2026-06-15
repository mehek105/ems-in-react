import React from 'react'
// import AcceptTask from './AcceptTask'
// import NewTask from './NewTask'
// import CompleteTask from './CompleteTask'
// import FailedTask from './FailedTask'

const TaskList = ({ data }) => {
    return (
        <div id='tasklist' className='h-[50%] overflow-x-auto flex items-center justify-start gap-5 flex-nowrap w-full py-1 mt-16'>
          <div className='h-full flex-shrink-0 w-[300px] bg-yellow-400 rounded-xl  p-5'>
            <div className='flex justify-between items-center'>
                <h3 className='bg-red-600  px-3 py-1 rounded'>High</h3>
                <h4 className='text-sm'>20 Feb 2026</h4>

            </div>
            <h2 className='mt-5 text-xl font-bold'>Make Youtube Video</h2>
            <p className='text-sm mt-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. At commodi voluptatem alias, nam soluta dolorem!</p>
          </div>
           <div className='h-full flex-shrink-0 w-[300px] bg-red-400 rounded-xl  p-5'>
            <div className='flex justify-between items-center'>
                <h3 className='bg-red-600  px-3 py-1 rounded'>High</h3>
                <h4 className='text-sm'>20 Feb 2026</h4>

            </div>
            <h2 className='mt-5 text-xl font-bold'>Make Youtube Video</h2>
            <p className='text-sm mt-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. At commodi voluptatem alias, nam soluta dolorem!</p>
          </div>
            <div className='h-full flex-shrink-0 w-[300px] bg-blue-400 rounded-xl  p-5'>
            <div className='flex justify-between items-center'>
                <h3 className='bg-red-600  px-3 py-1 rounded'>High</h3>
                <h4 className='text-sm'>20 Feb 2026</h4>

            </div>
            <h2 className='mt-5 text-xl font-bold'>Make Youtube Video</h2>
            <p className='text-sm mt-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. At commodi voluptatem alias, nam soluta dolorem!</p>
          </div>
              <div className='h-full flex-shrink-0 w-[300px] bg-green-400 rounded-xl  p-5'>
            <div className='flex justify-between items-center'>
                <h3 className='bg-red-600  px-3 py-1 rounded'>High</h3>
                <h4 className='text-sm'>20 Feb 2026</h4>

            </div>
            <h2 className='mt-5 text-xl font-bold'>Make Youtube Video</h2>
            <p className='text-sm mt-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. At commodi voluptatem alias, nam soluta dolorem!</p>
          </div>
              <div className='h-full flex-shrink-0 w-[300px] bg-pink-400 rounded-xl  p-5'>
            <div className='flex justify-between items-center'>
                <h3 className='bg-red-600  px-3 py-1 rounded'>High</h3>
                <h4 className='text-sm'>20 Feb 2026</h4>

            </div>
            <h2 className='mt-5 text-xl font-bold'>Make Youtube Video</h2>
            <p className='text-sm mt-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. At commodi voluptatem alias, nam soluta dolorem!</p>
          </div>
        </div>
    )   
}

export default TaskList