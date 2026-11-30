import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiDownload, FiExternalLink, FiArrowLeft } from 'react-icons/fi';
import { Worker, Viewer } from '@react-pdf-viewer/core';
import '@react-pdf-viewer/core/lib/styles/index.css';
import profile from '../Data/profile';

// Must match the installed pdfjs-dist version (see package.json).
const WORKER_URL = 'https://unpkg.com/pdfjs-dist@3.11.174/build/pdf.worker.min.js';

export default function Resume() {
  useEffect(() => {
    window.scrollTo({ top: 0 });
    document.title = `Resume · ${profile.name}`;
    return () => {
      document.title = `${profile.name} · Software Developer`;
    };
  }, []);

  return (
    <main id="main" className="resume-page">
      <div className="container">
        <Link to="/" className="back-link">
          <FiArrowLeft /> Back to home
        </Link>
        <div className="resume-head">
          <div>
            <p className="eyebrow">Resume</p>
            <h1 className="section-title">{profile.name}</h1>
          </div>
          <div className="resume-actions">
            <a href={profile.resumeUrl} download={profile.resumeFileName} className="btn btn-primary">
              <FiDownload /> Download PDF
            </a>
            <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              <FiExternalLink /> Open in new tab
            </a>
          </div>
        </div>

        <div className="card resume-viewer">
          <Worker workerUrl={WORKER_URL}>
            <Viewer
              fileUrl={profile.resumeUrl}
              renderLoader={() => <div className="resume-loading">Loading resume…</div>}
            />
          </Worker>
        </div>
      </div>
    </main>
  );
}
