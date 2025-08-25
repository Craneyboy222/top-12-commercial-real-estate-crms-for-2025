import React, { useState } from 'react';

interface CarouselProps {
  images: string[];
}

const Carousel: React.FC<CarouselProps> = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  return (
    <div className="relative">
      <button onClick={goToPrevious} className="absolute left-0 p-2 bg-black text-white" aria-label="Previous Image">&lt;</button>
      <img src={images[currentIndex]} alt={`Slide ${currentIndex + 1}`} className="w-full" />
      <button onClick={goToNext} className="absolute right-0 p-2 bg-black text-white" aria-label="Next Image">&gt;</button>
    </div>
  );
};

export default Carousel;