import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Food.css";

const Food = () => {

  const [search,setSearch] = useState("");
  const [meals,setMeals] = useState([]);


  const fetchMeals = () => {
    fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${search || "chicken"}`)
      .then(res=>res.json())
      .then(data=>setMeals(data.meals || []));
  };


  useEffect(()=>{
    fetchMeals();
  },[]);

  return (
    <div className="food">

      <h2 className="food-title">Explore Recipes</h2>
      <p className="food-sub">Search delicious meals.</p>

      <div className="food-search">
        <input
          placeholder="Search food..."
          onChange={(e)=>setSearch(e.target.value)}
        />
        <button onClick={fetchMeals}>Search</button>
      </div>
      

      <div className="meal-grid">

        {meals.map(meal=>(
          <div className="meal-card" key={meal.idMeal}>

            <img src={meal.strMealThumb} alt="" />

            <h3>{meal.strMeal}</h3>

            <Link to={`/recipe/${meal.idMeal}`} className="recipe-btn">
              View Recipe
            </Link>

          </div>
        ))}

      </div>

    </div>
  )
}

export default Food;