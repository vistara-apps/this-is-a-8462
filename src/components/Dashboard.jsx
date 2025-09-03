import React from 'react';
import { TrendingUp, FileImage, Clock, CheckCircle } from 'lucide-react';
import StatsCard from './StatsCard';
import RecentClaims from './RecentClaims';
import ProcessingChart from './ProcessingChart';

const Dashboard = ({ claims }) => {
  const totalPhotos = claims.reduce((acc, claim) => acc + (claim.photos?.length || 0), 0);
  const completedClaims = claims.filter(claim => claim.status === 'completed').length;
  const avgProcessingTime = claims.length > 0 ? '15 min' : '0 min';

  const stats = [
    {
      title: 'Total Claims',
      value: claims.length.toString(),
      change: '+12%',
      changeType: 'positive',
      icon: FileImage,
    },
    {
      title: 'Photos Processed',
      value: totalPhotos.toString(),
      change: '+18%',
      changeType: 'positive',
      icon: TrendingUp,
    },
    {
      title: 'Avg Processing Time',
      value: avgProcessingTime,
      change: '-25%',
      changeType: 'positive',
      icon: Clock,
    },
    {
      title: 'Completed Claims',
      value: completedClaims.toString(),
      change: '+8%',
      changeType: 'positive',
      icon: CheckCircle,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-dark-text-primary mb-2">Dashboard</h2>
        <p className="text-dark-text-secondary">Monitor your claims processing performance</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ProcessingChart />
        <RecentClaims claims={claims.slice(-5)} />
      </div>
    </div>
  );
};

export default Dashboard;