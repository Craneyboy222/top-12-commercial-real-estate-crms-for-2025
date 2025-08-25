import React, { FC, useState, ReactNode } from 'react';

interface WizardProps {
  steps: ReactNode[];
  onComplete: () => void;
}

const Wizard: FC<WizardProps> = ({ steps, onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      onComplete();
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  return (
    <div>
      <div>{steps[currentStep]}</div>
      <div className="flex justify-between mt-4">
        <button onClick={prevStep} className="btn" disabled={currentStep === 0}>
          Previous
        </button>
        <button onClick={nextStep} className="btn">
          {currentStep === steps.length - 1 ? 'Finish' : 'Next'}
        </button>
      </div>
    </div>
  );
};

export default Wizard;
