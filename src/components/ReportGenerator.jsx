import React from 'react';
import { Download, FileText, Calendar, Image } from 'lucide-react';

const ReportGenerator = ({ claimNumber, photos }) => {
  const generateReport = () => {
    // In a real app, this would generate a PDF or integrate with claims software
    const reportData = {
      claimNumber,
      generatedAt: new Date().toISOString(),
      totalPhotos: photos.length,
      damageCategories: getDamageCategories(),
      photos: photos.map(p => ({
        name: p.name,
        damageTypes: p.damageTypes,
      })),
    };
    
    // Create a downloadable JSON file (in real app, this would be a PDF)
    const blob = new Blob([JSON.stringify(reportData, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `claim-report-${claimNumber}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const getDamageCategories = () => {
    const categories = {};
    photos.forEach(photo => {
      photo.damageTypes.forEach(type => {
        categories[type] = (categories[type] || 0) + 1;
      });
    });
    return categories;
  };

  const damageCategories = getDamageCategories();

  return (
    <div className="space-y-6">
      <div className="surface p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-2xl font-bold text-dark-text-primary">Report Generated Successfully</h3>
            <p className="text-dark-text-secondary">Claim {claimNumber}</p>
          </div>
          <div className="w-16 h-16 bg-dark-accent/20 rounded-full flex items-center justify-center">
            <FileText className="w-8 h-8 text-dark-accent" />
          </div>
        </div>

        {/* Report Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="text-center p-4 bg-gray-800/50 rounded-lg">
            <Image className="w-8 h-8 text-dark-primary mx-auto mb-2" />
            <p className="text-2xl font-bold text-dark-text-primary">{photos.length}</p>
            <p className="text-sm text-dark-text-secondary">Photos Processed</p>
          </div>
          
          <div className="text-center p-4 bg-gray-800/50 rounded-lg">
            <Calendar className="w-8 h-8 text-dark-primary mx-auto mb-2" />
            <p className="text-2xl font-bold text-dark-text-primary">{Object.keys(damageCategories).length}</p>
            <p className="text-sm text-dark-text-secondary">Damage Types</p>
          </div>
          
          <div className="text-center p-4 bg-gray-800/50 rounded-lg">
            <FileText className="w-8 h-8 text-dark-primary mx-auto mb-2" />
            <p className="text-2xl font-bold text-dark-text-primary">1</p>
            <p className="text-sm text-dark-text-secondary">Report Generated</p>
          </div>
        </div>

        {/* Damage Breakdown */}
        <div className="mb-6">
          <h4 className="text-lg font-semibold text-dark-text-primary mb-3">Damage Categories</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {Object.entries(damageCategories).map(([type, count]) => (
              <div key={type} className="p-3 bg-gray-800/50 rounded-lg">
                <p className="font-medium text-dark-text-primary">{type}</p>
                <p className="text-sm text-dark-text-secondary">{count} photos</p>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex space-x-4">
          <button onClick={generateReport} className="btn-primary flex items-center space-x-2">
            <Download className="w-4 h-4" />
            <span>Download Report</span>
          </button>
          <button className="btn-secondary">
            Send to Claims System
          </button>
        </div>
      </div>

      {/* Photo Preview */}
      <div className="surface p-6">
        <h4 className="text-lg font-semibold text-dark-text-primary mb-4">Included Photos</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {photos.slice(0, 12).map(photo => (
            <div key={photo.id} className="relative group">
              <img
                src={photo.url}
                alt={photo.name}
                className="w-full h-24 object-cover rounded-lg"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all rounded-lg flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 text-white text-xs text-center p-2">
                  {photo.damageTypes.join(', ')}
                </div>
              </div>
            </div>
          ))}
          {photos.length > 12 && (
            <div className="w-full h-24 bg-gray-800 rounded-lg flex items-center justify-center">
              <span className="text-dark-text-secondary text-sm">
                +{photos.length - 12} more
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReportGenerator;