import React from 'react'

const Navbar = () => {
  return (
    <nav className='bg-slate-800 text-white'>
        <div className="mycontainer flex items-center justify-between px-4 h-14 py-5">

        <div className="logo font-bold text-white text-2xl">
            <span className='text-green-500'>&lt;</span>
            Pass
            <span className='text-green-500'>Mgr/&gt;</span>
        </div>
        {/* <ul>
            <li className='flex gap-4'>
                <a href="/" className='hover:font-bold'>Home</a>
                <a href="#" className='hover:font-bold'>About</a>
                <a href="#" className='hover:font-bold'>Contact</a>
            </li>
        </ul> */}
        <button className='text-white bg-green-500 my-5 flex cursor-pointer rounded-full justify-between items-center ring-white ring-1' onClick={() =>{window.open('https://github.com/dhanush-urs/passMgr.git', '_blank')}}>
          <img className='w-8 p-1 invert' src="icons/github.jpg" alt="github logo" />
          <span className='font-bold px-4'>GitHub</span>
        </button>
        </div>
    </nav>
  )
}

export default Navbar