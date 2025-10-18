import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import Recipe, { Ingredient } from './recipe';
import RecipeEditor from './RecipeEditor';
import parseRecipe from './parser';
export default function App() {


    //{ name: "example", ingredients: [{ name: "potato", amount: "2" }], steps: ["peal", "boil", "die"] }
    const [currentRecipe, setCurrentRecipe] = useState<Recipe | null>(null)
    const [fileReadError, setFileReadError] = useState<string | null>(null)

    useEffect(() => {
        api.onReadFileContents((contents: string, error: NodeJS.ErrnoException) => {
            if (error === null) {
                const recipe = parseRecipe(contents)
                console.log(recipe)
                setCurrentRecipe(recipe)
            }
            else {
                setFileReadError(error.message)
            }
        })
    }, [])

    const handleSelectingFile = async (e: React.MouseEvent<HTMLButtonElement>) => {
        const filePath = await api.openFile()
        if (filePath === undefined) {
            setCurrentRecipe(null)
            return
        }
        api.requestReadFileContents(filePath)
    }

    if (currentRecipe === null) {
        return (<div>
            {fileReadError === null ? <div></div> : <p>fileReadError</p>}
            <p><button onClick={handleSelectingFile}>Select recipe</button></p>
        </div>)
    }
    else {
        return (<div>
            <RecipeEditor recipeName={currentRecipe.name} ingredients={currentRecipe.ingredients} steps={currentRecipe.steps} />
        </div>)
    }
}

const root = createRoot(document.body);
root.render(<App />);