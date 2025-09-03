import React from 'react';
import { Clock, CheckCircle, AlertCircle } from 'lucide-react';

const RecentClaims = ({ claims }) => {
  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-dark-accent" />;
      case 'processing':
        return <Clock className="w-4 h-4 text-yellow-500" />;
      default:
        return <AlertCircle className="w-4 h-4 text-red-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'text-dark-accent';
      case 'processing':
        return 'text-yellow-500';
      default:
        return 'text-red-500';
    }
  };

  return (
    <div className="surface p-6">
      <h3 className="text-lg font-semibold text-dark-text-primary mb-4">Recent Claims</h3>
      <div className="space-y-4">
        {claims.length === 0 ? (
          <p className="text-dark-text-secondary text-center py-8">No claims processed yet</p>
        ) : (
          claims.map((claim) => (
            <div key={claim.id} className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
              <div className="flex items-center space-x-3">
                {getStatusIcon(claim.status)}
                <div>
                  <p className="text-sm font-medium text-dark-text-primary">{claim.number}</p>
                  <p className="text-xs text-dark-text-secondary">{claim.photos?.length || 0} photos</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`text-xs font-medium capitalize ${getStatusColor(claim.status)}`}>
                  {claim.status}
                </p>
                <p className="text-xs text-dark-text-secondary">
                  {new Date(claim.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default RecentClaims;