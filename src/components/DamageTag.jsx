import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';

const DamageTag = ({ tags, onChange }) => {
  const [isEditing, setIsEditing] = useState(false);
  const availableTags = ['Roof', 'Water', 'Fire', 'Wind', 'Hail', 'Structural', 'Interior', 'Exterior'];

  const addTag = (tag) => {
    if (!tags.includes(tag)) {
      onChange([...tags, tag]);
    }
  };

  const removeTag = (tagToRemove) => {
    onChange(tags.filter(tag => tag !== tagToRemove));
  };

  const getTagColor = (tag) => {
    const colors = {
      Roof: 'bg-red-500',
      Water: 'bg-blue-500',
      Fire: 'bg-orange-500',
      Wind: 'bg-gray-500',
      Hail: 'bg-purple-500',
      Structural: 'bg-yellow-500',
      Interior: 'bg-green-500',
      Exterior: 'bg-pink-500',
    };
    return colors[tag] || 'bg-gray-500';
  };

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-1">
        {tags.map(tag => (
          <span
            key={tag}
            className={`inline-flex items-center px-2 py-1 rounded text-xs text-white ${getTagColor(tag)}`}
          >
            {tag}
            <button
              onClick={() => removeTag(tag)}
              className="ml-1 hover:bg-black/20 rounded"
            >
              <X className="w-3 h-3" />
            </button>
          </span>
        ))}
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="inline-flex items-center px-2 py-1 rounded text-xs border border-gray-500 text-dark-text-secondary hover:border-gray-400"
        >
          <Plus className="w-3 h-3 mr-1" />
          Add Tag
        </button>
      </div>
      
      {isEditing && (
        <div className="flex flex-wrap gap-1 p-2 bg-gray-800 rounded">
          {availableTags.filter(tag => !tags.includes(tag)).map(tag => (
            <button
              key={tag}
              onClick={() => {
                addTag(tag);
                setIsEditing(false);
              }}
              className={`px-2 py-1 rounded text-xs text-white hover:opacity-80 ${getTagColor(tag)}`}
            >
              {tag}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default DamageTag;