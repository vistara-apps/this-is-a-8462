import React, { useState } from 'react';
import { Upload, FileImage, CheckCircle, AlertTriangle, Download } from 'lucide-react';
import UploadArea from './UploadArea';
import PhotoGallery from './PhotoGallery';
import ProcessingStatus from './ProcessingStatus';
import ReportGenerator from './ReportGenerator';

const ClaimProcessor = ({ onClaimCreated }) => {
  const [claimNumber, setClaimNumber] = useState('');
  const [photos, setPhotos] = useState([]);
  const [processing, setProcessing] = useState(false);
  const [step, setStep] = useState(1); // 1: Upload, 2: Review, 3: Report

  const handleFilesUploaded = (files) => {
    const newPhotos = Array.from(files).map((file, index) => ({
      id: Date.now() + index,
      file,
      name: file.name,
      url: URL.createObjectURL(file),
      damageTypes: [],
      isDuplicate: false,
      isBlurry: false,
      processed: false,
    }));
    setPhotos(newPhotos);
  };

  const processPhotos = async () => {
    setProcessing(true);
    
    // Simulate AI processing
    for (let i = 0; i < photos.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setPhotos(prev => prev.map((photo, index) => {
        if (index === i) {
          // Simulate AI detection results
          const damageTypes = getRandomDamageTypes();
          const isDuplicate = Math.random() < 0.1; // 10% chance
          const isBlurry = Math.random() < 0.05; // 5% chance
          
          return {
            ...photo,
            damageTypes,
            isDuplicate,
            isBlurry,
            processed: true,
          };
        }
        return photo;
      }));
    }
    
    setProcessing(false);
    setStep(2);
  };

  const getRandomDamageTypes = () => {
    const types = ['Roof', 'Water', 'Fire', 'Wind', 'Hail', 'Structural'];
    const numTypes = Math.floor(Math.random() * 3) + 1;
    const selectedTypes = [];
    
    for (let i = 0; i < numTypes; i++) {
      const randomType = types[Math.floor(Math.random() * types.length)];
      if (!selectedTypes.includes(randomType)) {
        selectedTypes.push(randomType);
      }
    }
    
    return selectedTypes;
  };

  const generateReport = () => {
    const claim = {
      number: claimNumber || `CLAIM-${Date.now()}`,
      photos: photos.filter(p => !p.isDuplicate && !p.isBlurry),
      status: 'completed',
      createdAt: new Date().toISOString(),
    };
    
    onClaimCreated(claim);
    setStep(3);
  };

  const resetProcessor = () => {
    setClaimNumber('');
    setPhotos([]);
    setStep(1);
    setProcessing(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-dark-text-primary mb-2">Process New Claim</h2>
          <p className="text-dark-text-secondary">Upload photos and let AI categorize damage automatically</p>
        </div>
        {step > 1 && (
          <button onClick={resetProcessor} className="btn-secondary">
            New Claim
          </button>
        )}
      </div>

      {/* Step Indicator */}
      <div className="flex items-center space-x-4 mb-8">
        {[1, 2, 3].map((stepNum) => (
          <div key={stepNum} className="flex items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
              step >= stepNum ? 'bg-dark-primary text-white' : 'bg-gray-700 text-dark-text-secondary'
            }`}>
              {stepNum}
            </div>
            {stepNum < 3 && (
              <div className={`w-16 h-1 mx-2 ${
                step > stepNum ? 'bg-dark-primary' : 'bg-gray-700'
              }`} />
            )}
          </div>
        ))}
      </div>

      {step === 1 && (
        <div className="space-y-6">
          <div className="surface p-6">
            <label className="block text-sm font-medium text-dark-text-primary mb-2">
              Claim Number (Optional)
            </label>
            <input
              type="text"
              value={claimNumber}
              onChange={(e) => setClaimNumber(e.target.value)}
              placeholder="Enter claim number..."
              className="w-full p-3 bg-gray-800 border border-gray-600 rounded-lg text-dark-text-primary focus:outline-none focus:border-dark-primary"
            />
          </div>

          <UploadArea onFilesUploaded={handleFilesUploaded} />
          
          {photos.length > 0 && (
            <div className="surface p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-dark-text-primary">
                  Uploaded Photos ({photos.length})
                </h3>
                <button
                  onClick={processPhotos}
                  disabled={processing}
                  className="btn-primary disabled:opacity-50"
                >
                  {processing ? 'Processing...' : 'Process with AI'}
                </button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {photos.map((photo) => (
                  <div key={photo.id} className="relative">
                    <img
                      src={photo.url}
                      alt={photo.name}
                      className="w-full h-24 object-cover rounded-lg"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-50 rounded-lg flex items-center justify-center">
                      {processing ? (
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <FileImage className="w-6 h-6 text-white" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {step === 2 && (
        <div className="space-y-6">
          <ProcessingStatus photos={photos} />
          <PhotoGallery photos={photos} setPhotos={setPhotos} />
          <div className="flex justify-end">
            <button onClick={generateReport} className="btn-primary">
              Generate Report
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <ReportGenerator
          claimNumber={claimNumber || `CLAIM-${Date.now()}`}
          photos={photos.filter(p => !p.isDuplicate && !p.isBlurry)}
        />
      )}
    </div>
  );
};

export default ClaimProcessor;