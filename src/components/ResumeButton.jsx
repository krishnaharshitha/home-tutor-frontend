import React from 'react';
import generateResumePDF from '../utils/pdfGenerator';

export default function ResumeButton({ tutor }){
  if(!tutor) return null;
  
  const handleResumeClick = (e) => {
    e.preventDefault();
    generateResumePDF(tutor);
  };

  return (
    <button 
      className="btn secondary" 
      onClick={handleResumeClick} 
      aria-label={`Download resume for ${tutor.name}`}
    >
      Resume
    </button>
  );
}