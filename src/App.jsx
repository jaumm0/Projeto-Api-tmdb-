import { useState } from 'react'
import './App.css'
import SearchNavBar from "./components/SearchNavBar"
import InfoWeb from "./components/InfoWeb"
import MovieList from "./components/MovieList"


function App() {
  
  return (
    <div className='w-full h-full overflow-x-hidden'>
      <SearchNavBar/>
      <InfoWeb/>
      <MovieList/>
    </div>
  )
}

export default App
