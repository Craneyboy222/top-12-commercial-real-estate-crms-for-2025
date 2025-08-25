import React, { useState } from 'react';

interface AccordionProps {
  title: string;
  content: string;
}

const Accordion: React.FC<AccordionProps> = ({ title, content }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleAccordion = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="border rounded-lg mb-2">
      <button
        onClick={toggleAccordion}
        className="w-full text-left p-4 bg-gray-100 hover:bg-gray-200 focus:outline-none"
        aria-expanded={isOpen}
        aria-controls="accordion-content"
      >
        {title}
      </button>
      {isOpen && (
        <div id="accordion-content" className="p-4">
          {content}
        </div>
      )}
    </div>
  );
};

export default Accordion;