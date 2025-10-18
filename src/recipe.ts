export interface Ingredient {
    name: string;
    amount: string;
}
export default interface Recipe {
    name: string | null;
    ingredients: Ingredient[];
    steps : string[];
}