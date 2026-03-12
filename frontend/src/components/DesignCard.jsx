import React from 'react';

const DesignCard = ({ design }) => {
  return (
    <div className="border rounded-lg overflow-hidden shadow-lg">
      <img src={design.preview_image} alt={design.title} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="font-bold">{design.title}</h3>
      </div>
    </div>
  );
};

export default DesignCard;
