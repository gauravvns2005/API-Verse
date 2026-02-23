import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import './RecipeDetail.css'


const RecipeDetail = () => {

    const {id} =useParams();
    const [meal, setMeal] = useState(null);

    useEffect(() => {
        fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
        .then(res=>res.json())
        .then(data=>setMeal(data.meals[0]));
    }, [id]);

    if(!meal){
        return <p>Loading...</p>
    }

  return (
    <div className='recipe-detail'>
      {/* left side */}
      <div className="recipe-left">
        {meal.strYoutube && (
            <iframe
            src={meal.strYoutube.replace("watch?v=","embed/")}
            title="video"
        />
        )}
      </div>

      {/* right side */}
      <div className="recipe-right">
        <h2>{meal.strMeal}</h2>
        <hr />
        <h4>Ingredients</h4>

        <ul>
            {[...Array(10)].map((_,i)=>(
                meal[`strIngredient${i+1}`] &&
                <li key={i}>{meal[`strIngredient${i+1}`]}</li>
            ))}
        </ul>

            <hr />
        <h4>Cooking Steps</h4>
        <p>{meal.strInstructions}</p>
        <hr />
      </div>
    </div>
  )
}

export default RecipeDetail
