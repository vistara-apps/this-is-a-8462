import React from 'react';
import { CheckCircle, AlertTriangle, Copy, Eye } from 'lucide-react';

const ProcessingStatus = ({ photos }) => {
  const totalPhotos = photos.length;
  const duplicates = photos.filter(p => p.isDuplicate).length;
  const blurry = photos.filter(p => p.isBlurry).length;
  const usable = photos.filter(p => !p.isDuplicate && !p.isBlurry).length;

  return (
    <div className="surface p-6">
      <h3 className="text-lg font-semibold text-dark-text-primary mb-4">Processing Results</h3>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="text-center p-4 bg-gray-800/50 rounded-lg">
          <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-2">
            <Eye className="w-6 h-6 text-blue-400" />
          </div>
          <p className="text-2xl font-bold text-dark-text-primary">{totalPhotos}</p>
          <p className="text-sm text-dark-text-secondary">Total Photos</p>
        </div>
        
        <div className="text-center p-4 bg-gray-800/50 rounded-lg">
          <div className="w-12 h-12 bg-dark-accent/20 rounded-full flex items-center justify-center mx-auto mb-2">
            <CheckCircle className="w-6 h-6 text-dark-accent" />
          </div>
          <p className="text-2xl font-bold text-dark-text-primary">{usable}</p>
          <p className="text-sm text-dark-text-secondary">Usable</p>
        </div>
        
        <div className="text-center p-4 bg-gray-800/50 rounded-lg">
          <div className="w-12 h-12 bg-yellow-500/20 rounded-full flex items-center justify-center mx-auto mb-2">
            <Copy className="w-6 h-6 text-yellow-400" />
          </div>
          <p className="text-2xl font-bold text-dark-text-primary">{duplicates}</p>
          <p className="text-sm text-dark-text-secondary">Duplicates</p>
        </div>
        
        <div className="text-center p-4 bg-gray-800/50 rounded-lg">
          <div className="w-12 h-12 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-2">
            <AlertTriangle className="w-6 h-6 text-red-400" />
          </div>
          <p className="text-2xl font-bold text-dark-text-primary">{blurry}</p>
          <p className="text-sm text-dark-text-secondary">Low Quality</p>
        </div>
      </div>
    </div>
  );
};

export default ProcessingStatus;