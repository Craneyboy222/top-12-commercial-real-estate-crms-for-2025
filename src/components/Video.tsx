import React from 'react';

interface VideoProps {
  src: string;
  controls?: boolean;
  className?: string;
}

const Video: React.FC<VideoProps> = ({ src, controls = true, className }) => {
  return (
    <video src={src} controls={controls} className={className} aria-label="video content">
      Your browser does not support the video tag.
    </video>
  );
};

export default Video;
