import './Main.css';
import { useState } from "react";

export default function Main() {
  let [ingredients, setIngredients] = useState([])
  const [recipeShown, setRecipeShown] = useState(false)

  function addIngredient(formData) {
    const newIngredient = formData.get('ingredient')
    setIngredients(prevIngredients => [...prevIngredients, newIngredient])
  }

  function getRecipe() {
    setRecipeShown(prev => !prev)
  }

  return (
    <>
      <form action={addIngredient} className="inline-form">
        <input name='ingredient' className='form-input' type="text" placeholder='Type your ingredient' />
        <button className="form-button" type="submit">
          + Add ingredient
        </button>
      </form>

      { ingredients.length >= 1 &&
        <section>
          <h1>Ingredients on hand:</h1>
          <ul>
            {ingredients.map((i, index) => {
              return <li key={index}>{i}</li>
            })}
          </ul>
          { ingredients.length >= 3 &&
            <div className='get-recipe-container'>
              <div>
                <h3>Ready for a recipe?</h3>
                <p>Generate a recipe from your list of ingredients.</p>
              </div>
              <button onClick={getRecipe}>Get a recipe</button>
            </div>
          }
        </section>
      }
      { recipeShown === true &&
        <section>
          <h1>Recipe:</h1>
          <p>Just use your imagination</p>
        </section>
      }
    </>
  )
}
