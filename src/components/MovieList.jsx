import { useState, useEffect, use } from 'react';
import axios from 'axios'
import Carousel from './Carousel'

function MovieList() {
    const [movies, setMovies ] = useState([])
    const[series, setSeries] =useState([])
    const [open, setOpen] = useState(false);
  

    useEffect(() => {
      getMovies();
      getSeries();
    },[])

  const getMovies = () => {
    axios ({
      method :"get",
      url:"https://api.themoviedb.org/3/discover/movie",
      params: {
        api_key:"13a2b6883882a484c89ed76bb85aa503",
        language:"pt-BR",
      }
    }).then(response =>{
      setMovies(response.data.results);
      console.log(response)
    })
  }
  
  const getSeries = () => {
    axios ({
      method :"get",
      url:"https://api.themoviedb.org/3/discover/tv",
      params: {
        api_key:"13a2b6883882a484c89ed76bb85aa503",
        language:"pt-BR",
      }
    }).then(response =>{
      setSeries(response.data.results);
      console.log(response)
    })
  }
  return (
    <div className='grid lg:grid-cols-5 md:grid-cols-4 sm:grid-cols-2  gap-5 py-5 px-5 bg-bgNavbar   '>
        {movies && movies.map ( (movie) => 
        <div className=''>
          <a
              onClick={() => setOpen(true)}
              className='cursor-pointer'
              >
            <ul className='bg-bgbutton text-white trasnsition duration-150 hover:scale-105 rounded-xl '>
              
                <li>
                    <h1 className='font-bold flex justify-center py-3 px-2 place-items-center'> {movie.title} </h1>
                </li> 
              <img 
                src={`https://image.tmdb.org/t/p/original/${movie.poster_path}`}
                className=' sm:block md:bolck lg:block px-2 py-2' 
              /> 
            </ul>
          </a>
        </div>  
        )};
   

      {open && (  
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-bgbutton border w-200 h-150 p-6 rounded-lg relative">
          
            <button
              onClick={() => setOpen(false)}
              className="absolute top-3 right-3 cursor-pointer hover:bg-white hover:rounded-lg w-6 transition-all duration-150 "
            >
              ✕
            </button>
          </div>
        </div>  
        )}
    </div>  
    
  );
}

export default MovieList;
