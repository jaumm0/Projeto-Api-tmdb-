import { useState, useEffect, use } from 'react';
import axios from 'axios'
function MovieList() {
  const [movies, setMovies ] = useState([])
  const[lmovies, setlmovies] =useState([])
  

  useEffect(() => {
    getMovies();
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
  return (
    <div className='grid lg:grid-cols-5 md:grid-cols-4 sm:grid-cols-2  gap-5 py-5 px-5 bg-bgNavbar  '>
        {movies && movies.map((movie) =>
        <ul className='bg-bgbutton text-white trasnsition duration-150 hover:scale-105 rounded-xl '>

          <li>
              <h1 className='font-bold flex justify-center py-3 px-2 place-items-center'> {movie.title} </h1>
          </li>
          <img 
          src={`https://image.tmdb.org/t/p/original/${movie.poster_path}`}
          className=' sm:block md:bolck lg:block px-2 py-2   ' 
          /> 
          
        </ul>
        
        
        )};
     
      
    </div>  
  );
}

export default MovieList;
