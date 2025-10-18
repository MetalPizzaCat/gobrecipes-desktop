import Recipe, { Ingredient } from "./recipe"

function parseIngredient(text: string, start: number): [Ingredient, number] | null {
    let offset = start
    if (start >= text.length) {
        return null
    }
    while (offset < text.length && "\n\t ".includes(text[offset])) {
        offset += 1
    }
    if (text[offset] != '-') {
        return null
    }
    offset += 1
    let name = ""

    while (offset < text.length && !"\n:#".includes(text[offset])) {
        name += text[offset]
        offset += 1
    }

    if (text[offset] != ':') {
        return null
    }
    offset += 1
    let amount = ""
    while (offset < text.length && !"\n#-".includes(text[offset])) {
        amount += text[offset]
        offset += 1
    }
    return [{ name: name.trim(), amount: amount.trim() }, offset]
}

function isEmptyOrSpaces(str : string){
    return str === null || str.match(/^ *$/) !== null;
}

export default function parseRecipe(text: string): Recipe {
    // find the title
    const sourceText = text.trim()
    let currentPos = 0
    if (isEmptyOrSpaces(sourceText)) {
        return { name: null, ingredients: [], steps: [] }
    }
    while (currentPos < sourceText.length && "\n \t".includes(sourceText[currentPos])) {
        currentPos += 1
    }
    let name: string | null = null
    if (sourceText[currentPos] == '"') {
        currentPos += 1
        name = ""
        while (currentPos < sourceText.length && !"\"-:#\n".includes(sourceText[currentPos])) {
            name += sourceText[currentPos]
            currentPos += 1
        }

        currentPos += 1
    }
    const ingredients: Ingredient[] = []
    while (currentPos < sourceText.length && sourceText[currentPos] != '-' && sourceText[currentPos] != '#') {
        currentPos += 1
    }
    if (currentPos < sourceText.length && sourceText[currentPos] == '-') {
        let ingredientParseResult = parseIngredient(sourceText, currentPos)
        while (ingredientParseResult != null) {
            const [ingredient, offset] = ingredientParseResult
            ingredients.push(ingredient)
            currentPos = offset
            ingredientParseResult = parseIngredient(sourceText, currentPos)
        }
    }
    let step = ""

    const steps: string[] = []

    while (currentPos < sourceText.length) {
        if (sourceText[currentPos] == '#') {
            if (!isEmptyOrSpaces(step)) {
                steps.push(step.trim()) // TODO: remove new lines
            }
            step = ""
        } else {
           step += sourceText[currentPos]
        }
        currentPos += 1
    }
    if (!isEmptyOrSpaces(step)) {
        steps.push(step.trim())
    }
    return {name : name, ingredients : ingredients, steps : steps}
} 