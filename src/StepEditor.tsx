interface StepEditorData {
    step: string;
    stepId: number;
    onStepChanged: (value: string, id: number) => void;
}

const StepEditor: React.FC<StepEditorData> = ({ step, stepId, onStepChanged: stepChanged }) => {

    const handleStepChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        stepChanged(e.target.value, stepId)
    }

    return <input value={step} onChange={handleStepChange} />
}

export default StepEditor;