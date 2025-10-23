
import React, { useState } from 'react';
import { InfoIcon } from '../../constants/icons';

interface TooltipProps {
  text: string;
  children?: React.ReactNode;
}

const Tooltip: React.FC<TooltipProps> = ({ text, children }) => {
  const [visible, setVisible] = useState(false);

  return (
    <div 
      className="relative inline-flex items-center"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      {children || <InfoIcon />}
      {visible && (
        <div className="absolute bottom-full mb-2 w-64 p-2 text-sm text-white bg-gray-900 border border-gray-700 rounded-lg shadow-lg z-10">
          {text}
        </div>
      )}
    </div>
  );
};

export default Tooltip;
