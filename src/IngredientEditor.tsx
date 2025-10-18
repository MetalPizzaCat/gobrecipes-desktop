import React from "react";

interface IngredientEditorData {
    text: string;
    amount: string;
    id: number;
    onTextChanged: (text: string, id: number) => void;
    onAmountChanged: (amount: string, id: number) => void;
}

const IngredientEditor: React.FC<IngredientEditorData> = ({ text, amount, id, onTextChanged, onAmountChanged }) => {
    const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        onTextChanged(e.target.value, id)
    }
    const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        onAmountChanged(e.target.value, id)
    }
    return (<div>
        <input value={text} onChange={handleTextChange}></input>
        <span>:</span>
        <input value={amount} onChange={handleAmountChange}></input>
    </div>)
}

export default IngredientEditor;