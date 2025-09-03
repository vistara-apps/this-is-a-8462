import React, { useState, useRef } from 'react';
import { Upload, Image } from 'lucide-react';

const UploadArea = ({ onFilesUploaded }) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = Array.from(e.dataTransfer.files).filter(file => 
      file.type.startsWith('image/')
    );
    
    if (files.length > 0) {
      onFilesUploaded(files);
    }
  };

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
      onFilesUploaded(files);
    }
  };

  const openFileDialog = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="surface p-8">
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={openFileDialog}
        className={`border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-all ${
          isDragging
            ? 'border-dark-primary bg-dark-primary/10'
            : 'border-gray-600 hover:border-gray-500'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/*"
          onChange={handleFileSelect}
          className="hidden"
        />
        
        <div className="flex flex-col items-center space-y-4">
          <div className="w-16 h-16 bg-dark-primary/20 rounded-full flex items-center justify-center">
            {isDragging ? (
              <Upload className="w-8 h-8 text-dark-primary" />
            ) : (
              <Image className="w-8 h-8 text-dark-primary" />
            )}
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-dark-text-primary mb-2">
              {isDragging ? 'Drop photos here' : 'Upload Property Damage Photos'}
            </h3>
            <p className="text-dark-text-secondary">
              Drag and drop photos here, or click to browse
            </p>
            <p className="text-sm text-dark-text-secondary mt-2">
              Supports JPG, PNG, HEIC formats
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadArea;