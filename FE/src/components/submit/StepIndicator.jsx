export default function StepIndicator({ currentStep, totalSteps }) {
  return (
    <div className="step-bar">
      {Array.from({ length: totalSteps }).map((_, i) => {
        const stepNum = i + 1;
        const isActive = stepNum === currentStep;
        const isCompleted = stepNum < currentStep;
        return (
          <div key={stepNum} className="step-wrap">
            <div className={`step-node ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`} data-step={stepNum}>
              {isCompleted ? '✓' : stepNum}
            </div>
            {i < totalSteps - 1 && (
              <div className={`step-connector ${isCompleted ? 'filled' : ''}`}></div>
            )}
          </div>
        );
      })}
    </div>
  );
}
