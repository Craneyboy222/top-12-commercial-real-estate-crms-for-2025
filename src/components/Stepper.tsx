import React, { FC, ReactNode } from 'react';

interface StepperProps {
  steps: string[];
  currentStep: number;
}

const Stepper: FC<StepperProps> = ({ steps, currentStep }) => {
  return (
    <nav aria-label="Progress">
      <ol className="flex items-center">
        {steps.map((step, index) => (
          <li key={step} className="relative">
            {index !== 0 && <div className="absolute inset-0 flex items-center">
              <div className="h-0.5 w-full bg-gray-300" />
            </div>}
            <button
              type="button"
              className={`relative flex items-center justify-center w-8 h-8 rounded-full ${index <= currentStep ? 'bg-blue-500' : 'bg-gray-300'}`}
              aria-current={index === currentStep ? 'step' : undefined}
            >
              {index + 1}
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Stepper;
