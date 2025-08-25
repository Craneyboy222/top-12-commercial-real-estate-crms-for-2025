import React, { useRef } from 'react';

interface FileUploadProps {
  onUpload: (files: FileList) => void;
  className?: string;
}

const FileUpload: React.FC<FileUploadProps> = ({ onUpload, className }) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      onUpload(event.target.files);
    }
  };

  return (
    <div className={className} aria-label="file upload">
      <input type="file" ref={fileInputRef} onChange={handleFileChange} aria-label="upload files" />
    </div>
  );
};

export default FileUpload;
