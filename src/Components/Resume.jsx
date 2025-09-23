import React from 'react';
import { motion } from 'framer-motion';
import { FaDownload, FaGoogleDrive } from 'react-icons/fa';
import { Worker, Viewer } from '@react-pdf-viewer/core';
import '@react-pdf-viewer/core/lib/styles/index.css';
import './Resume.css';
import resumeFile from './Resume2.pdf';  

const Resume = () => {
  const driveUrl = 'https://drive.google.com/file/d/1ZbF1k6S7IwSKJQ2fLvKVurY9gUTE1KLu/view?usp=sharing'; 

  return (
    <div className="resume-container">
      <motion.div 
        className="resume-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1>My Resume</h1>
        <div className="resume-actions">
          <motion.a
            href={resumeFile}
            download="ShashankShekhar_Resume.pdf"
            className="download-button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaDownload /> Download PDF
          </motion.a>
          <motion.a
            href={driveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="drive-button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaGoogleDrive /> View on Drive
          </motion.a>
        </div>
      </motion.div>

      <motion.div 
        className="resume-viewer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <div className="pdf-viewer-wrapper">
          <Worker workerUrl={`https://unpkg.com/pdfjs-dist@3.11.174/build/pdf.worker.min.js`}>
            <Viewer fileUrl={resumeFile} />  {/* ✅ Passing the imported file as URL */}
          </Worker>
        </div>
      </motion.div>
    </div>
  );
};

export default Resume;
