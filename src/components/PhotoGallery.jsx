import React from 'react';
import { X, AlertTriangle, Copy } from 'lucide-react';
import DamageTag from './DamageTag';

const PhotoGallery = ({ photos, setPhotos }) => {
  const updatePhotoTags = (photoId, newTags) => {
    setPhotos(prev => prev.map(photo => 
      photo.id === photoId 
        ? { ...photo, damageTypes: newTags }
        : photo
    ));
  };

  const removePhoto = (photoId) => {
    setPhotos(prev => prev.filter(photo => photo.id !== photoId));
  };

  const categorizePhotos = () => {
    const usable = photos.filter(p => !p.isDuplicate && !p.isBlurry);
    const duplicates = photos.filter(p => p.isDuplicate);
    const lowQuality = photos.filter(p => p.isBlurry);
    
    return { usable, duplicates, lowQuality };
  };

  const { usable, duplicates, lowQuality } = categorizePhotos();

  const PhotoCard = ({ photo, showIssues = false }) => (
    <div className={`relative group border rounded-lg overflow-hidden ${
      photo.isDuplicate ? 'border-yellow-500' : 
      photo.isBlurry ? 'border-red-500' : 
      'border-gray-600'
    }`}>
      <img
        src={photo.url}
        alt={photo.name}
        className="w-full h-48 object-cover"
      />
      
      {showIssues && (
        <div className="absolute top-2 left-2">
          {photo.isDuplicate && (
            <div className="bg-yellow-500 text-black px-2 py-1 rounded text-xs flex items-center">
              <Copy className="w-3 h-3 mr-1" />
              Duplicate
            </div>
          )}
          {photo.isBlurry && (
            <div className="bg-red-500 text-white px-2 py-1 rounded text-xs flex items-center">
              <AlertTriangle className="w-3 h-3 mr-1" />
              Blurry
            </div>
          )}
        </div>
      )}
      
      <button
        onClick={() => removePhoto(photo.id)}
        className="absolute top-2 right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <X className="w-4 h-4" />
      </button>
      
      <div className="p-3 bg-gray-800">
        <p className="text-sm text-dark-text-primary mb-2 truncate">{photo.name}</p>
        {!showIssues && (
          <DamageTag
            tags={photo.damageTypes}
            onChange={(newTags) => updatePhotoTags(photo.id, newTags)}
          />
        )}
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Usable Photos */}
      <div className="surface p-6">
        <h3 className="text-lg font-semibold text-dark-text-primary mb-4">
          Usable Photos ({usable.length})
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {usable.map(photo => (
            <PhotoCard key={photo.id} photo={photo} />
          ))}
        </div>
      </div>

      {/* Issues */}
      {(duplicates.length > 0 || lowQuality.length > 0) && (
        <div className="surface p-6">
          <h3 className="text-lg font-semibold text-dark-text-primary mb-4">
            Photos with Issues ({duplicates.length + lowQuality.length})
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {[...duplicates, ...lowQuality].map(photo => (
              <PhotoCard key={photo.id} photo={photo} showIssues />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PhotoGallery;