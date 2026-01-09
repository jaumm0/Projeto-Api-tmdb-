import { useState } from 'react'
 function  SearchNavBar (){


    return (
    <header
      className='bg-bgNavbar text-white  grid lg:grid-cols-1 place-items-center  md:grid-cols-1 sm:grid-cols-1 trasnsition-all duration-300 h-20  '
        >
        <input
          type="search" 
          name="Seach you movies" 
          placeholder='Seach you movies' 
          id=""
          className=' h-11  rounded-xl px-5 bg-bgbutton w-full lg:w-200 md:w-200 sm:100 ' 
          />

    </header>
  )}

export default SearchNavBar