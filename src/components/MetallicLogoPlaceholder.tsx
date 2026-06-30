import React, { useState } from 'react';
import logoPlaceholder from '../assets/logo-placeholder.svg';

export const MetallicLogoPlaceholder: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="metallic-logo-container"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="metallic-ambient-glow" />
      <div className="metallic-pedestal">
        <div className="pedestal-ring pedestal-ring-1" />
        <div className="pedestal-ring pedestal-ring-2" />
        
        <div className={`metallic-logo-mount ${isHovered ? 'hover-float' : ''}`}>
          <img 
            src={logoPlaceholder} 
            alt="螺絲帽先生 AI 跨媒體整合顧問 Logo" 
            className="metallic-svg-img"
          />
          <div className="metallic-gloss-sheen" />
        </div>
      </div>
    </div>
  );
};
