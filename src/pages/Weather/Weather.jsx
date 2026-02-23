import {useState, useEffect} from 'react'
import './Weather.css'
import { FaWind } from "react-icons/fa";
import { MdWaterDrop } from "react-icons/md";
import { BsSun } from "react-icons/bs";

const API_KEY = "8e311c9c0ae2a050ab5a1de990dd7d04"


const Weather = () => {

    const [city, setCity] = useState("Jalandhar");
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");


    const fetchWeather = async () => {
        setLoading(true);
        setError("");

        try{
            const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`)

            if(!res.ok){
                throw new Error("City not found!");
            }

            const json = await res.json();
            setData(json);
        }
        catch(err)
        {
            setError(err.message);
        }

        setLoading(false);
    };


    useEffect(()=>{
        fetchWeather();
    }, []);


  return (
    <div className='weather'>
      {/* search */}
      <div className="search-bar">
        <h1>Weather Forecast</h1>

        <div>
            <input type="text" value={city} onChange={(e) => setCity(e.target.value)} placeholder='Enter city...'/>

            <button onClick={fetchWeather} className='search-btn'>Search</button>
        </div>
      </div>

      {loading && <p className='loading'>Loading...</p>}
      {error && <p className='error'>{error}</p>}


        {data && (
            <>
                {/* card */}
                <div className="weather-cards">
                    <h2>{data.name}, {data.sys.country}</h2>
                    <h1>{Math.round(data.main.temp)}°C</h1>
                    <p>{data.weather[0].main}</p>

                    <div className="stats">
                        <div><FaWind size={46}/> <h2>{data.wind.speed} km/h</h2></div>
                        <div><MdWaterDrop size={46}/> <h2>{data.main.humidity}%</h2></div>
                        <div><BsSun size={46}/> <h2>{data.clouds.all}%</h2></div>
                    </div>
                </div>

                <div className="other-info">
                    <div className="other-card">
                        <h3>Feels Like</h3>
                        <p>{data.main.feels_like}°C</p>
                    </div>
                    <div className="other-card">
                        <h3>Min Temp</h3>
                        <p>{data.main.temp_min}°C</p>
                    </div>
                    <div className="other-card">
                        <h3>Max Temp</h3>
                        <p>{data.main.temp_max}°C</p>
                    </div>
                </div>
            </>
        )}

    </div>
  )
}

export default Weather
