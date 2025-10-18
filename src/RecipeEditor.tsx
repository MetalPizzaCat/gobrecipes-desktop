import React, { useState } from "react";
import { Ingredient } from "./recipe";
import StepEditor from "./StepEditor";
import IngredientEditor from "./IngredientEditor";

interface RecipeEditorData {
    recipeName: string;
    ingredients: Ingredient[];
    steps: string[];
}

const RecipeEditor: React.FC<RecipeEditorData> = ({ recipeName, ingredients, steps }) => {
    const [currentRecipeName, setCurrentRecipeName] = useState(recipeName);
    const [currentIngredients, setCurrentIngredients] = useState(ingredients);
    const [currentSteps, setCurrentSteps] = useState(steps);
    const [isEditing, setIsEditing] = useState(false)

    const handleStepChange = (value: string, id: number) => {
        setCurrentSteps(currentSteps.map((s, i) => (id !== i ? s : value)))
    }

    const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setCurrentRecipeName(e.target.value)
    }

    const handleIngredientTextChange = (text: string, id: number) => {
        setCurrentIngredients(currentIngredients.map((ingredient, i) => (i !== id ? ingredient : { ...ingredient, name: text })))
    }

    const handleIngredientAmountChange = (amount: string, id: number) => {
        setCurrentIngredients(currentIngredients.map((ingredient, i) => (i !== id ? ingredient : { ...ingredient, amount: amount })))
    }

    const handleStartEdit = (e: React.MouseEvent<HTMLButtonElement>) => {
        setIsEditing(true)
    }

    const handleEndEdit = (e: React.MouseEvent<HTMLButtonElement>) => {
        setIsEditing(false)
    }

    const handleAddIngredient = (e: React.MouseEvent<HTMLButtonElement>) => {
        setCurrentIngredients([...currentIngredients, { name: "", amount: "" }])
    }

    const handleAddStep = (e: React.MouseEvent<HTMLButtonElement>) => {
        setCurrentSteps([...currentSteps, ""])
    }


    if (isEditing) {
        return (<div>
            <div><h1><input value={currentRecipeName} onChange={handleNameChange}></input></h1>
                <button onClick={handleEndEdit}>Save</button>
            </div>
            <div>
                <h2>Ingredients</h2>
                <div>
                    {currentIngredients.map((ingredient, i) => (<IngredientEditor
                        id={i}
                        key={i}
                        text={ingredient.name}
                        amount={ingredient.amount}
                        onTextChanged={handleIngredientTextChange}
                        onAmountChanged={handleIngredientAmountChange} />))}
                </div>
                <button onClick={handleAddIngredient}>Add</button>
            </div>
            <div>
                <h2>Steps</h2>
                <div>
                    {currentSteps.map((step, i) => (<StepEditor step={step} key={i} stepId={i} onStepChanged={handleStepChange} />))}

                </div>
                <button onClick={handleAddStep}>Add</button>
            </div>
        </div>)
    }
    else {
        return (<div>
            <div><h1>{currentRecipeName}</h1><button onClick={handleStartEdit}>Edit</button></div>
            <div>
                <h2>Ingredients</h2>
                <div>
                    {currentIngredients.map((ingredient, i) => (<p key={i}>{ingredient.name} :{ingredient.amount}</p>))}
                </div>
            </div>
            <div>
                <h2>Steps</h2>
                <div>
                    {currentSteps.map((step, i) => <p key={i}>{step}</p>)}
                </div>
            </div>
        </div>)
    }


}

export default RecipeEditor;