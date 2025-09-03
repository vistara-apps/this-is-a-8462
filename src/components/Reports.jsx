import React from 'react';
import { FileText, Download, Calendar, Eye } from 'lucide-react';

const Reports = ({ claims }) => {
  const completedClaims = claims.filter(claim => claim.status === 'completed');

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-dark-text-primary mb-2">Reports</h2>
        <p className="text-dark-text-secondary">View and download generated claim reports</p>
      </div>

      {completedClaims.length === 0 ? (
        <div className="surface p-12 text-center">
          <FileText className="w-16 h-16 text-dark-text-secondary mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-dark-text-primary mb-2">No Reports Yet</h3>
          <p className="text-dark-text-secondary">Process some claims to see reports here</p>
        </div>
      ) : (
        <div className="surface overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-800/50">
              <tr>
                <th className="text-left p-4 text-dark-text-primary font-semibold">Claim Number</th>
                <th className="text-left p-4 text-dark-text-primary font-semibold">Date Generated</th>
                <th className="text-left p-4 text-dark-text-primary font-semibold">Photos</th>
                <th className="text-left p-4 text-dark-text-primary font-semibold">Status</th>
                <th className="text-left p-4 text-dark-text-primary font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {completedClaims.map((claim) => (
                <tr key={claim.id} className="border-t border-gray-700">
                  <td className="p-4 text-dark-text-primary font-medium">{claim.number}</td>
                  <td className="p-4 text-dark-text-secondary">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(claim.createdAt).toLocaleDateString()}</span>
                    </div>
                  </td>
                  <td className="p-4 text-dark-text-secondary">{claim.photos?.length || 0}</td>
                  <td className="p-4">
                    <span className="px-2 py-1 bg-dark-accent/20 text-dark-accent text-xs rounded-full">
                      {claim.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex space-x-2">
                      <button className="p-2 hover:bg-gray-700 rounded-lg transition-colors">
                        <Eye className="w-4 h-4 text-dark-text-secondary" />
                      </button>
                      <button className="p-2 hover:bg-gray-700 rounded-lg transition-colors">
                        <Download className="w-4 h-4 text-dark-text-secondary" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Reports;