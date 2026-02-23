import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import './MovieDetail.css'


const MovieDetail = () => {

    const {id} = useParams();
    const [movie, setMovie] = useState(null);

    useEffect(()=>{
        fetch(`https://www.omdbapi.com/?apikey=553303de&i=${id}&plot=full`)
      .then(res=>res.json())
      .then(data=>setMovie(data));
    }, [id]);

    if(!movie){
        return <p>Loading...</p>
    }

  return (
    <div className='movie-detail'>
      {/* left side */}
      <div className="movie-left">
        <img src={movie.Poster} alt="poster" />
      </div>

      {/* right side */}
      <div className="movie-right">
        <h2>{movie.Title}</h2>
        <p><b>Year:</b> {movie.Year}</p>
        <p><b>Genre:</b> {movie.Genre}</p>
        <p><b>Director:</b> {movie.Director}</p>
        <p><b>Actors:</b> {movie.Actors}</p>
        <p><b>IMDB Rating:</b> {movie.imdbRating}</p>

        <h4>Story</h4>
        <p>{movie.Plot}</p>
      </div>
    </div>
  )
}

export default MovieDetail
