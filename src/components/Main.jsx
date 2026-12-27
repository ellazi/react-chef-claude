import './Main.css';
import { useState } from "react";

export default function Main() {
  // let [ingredient, setIngredient] = useState('')
  let [ingredients, setIngredients] = useState([])

  function submitted(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget)
    const newIngredient = formData.get('ingredient')

    setIngredients(prevIngredients => [...prevIngredients, newIngredient])
  }

  return (
    <>
      <form onSubmit={submitted} className="inline-form" action="">
        <input name='ingredient' className='form-input' type="text" placeholder='Type your ingredient' />
        <button className="form-button" type="submit">
          + Add ingredient
        </button>
      </form>

      <ul>
        {ingredients.map((i, index) => {
          return <li key={index}>{i}</li>
        })}
      </ul>
    </>
  )
}
