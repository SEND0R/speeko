/**
 * @file FileDropZone.jsx
 * @description Drag-and-drop zone and file picker for PDF, DOCX, TXT files.
 */
import React, { useCallback, useState } from 'react';
import { Upload } from 'lucide-react';

export const FileDropZone = ({ onFileDrop }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragging(true);
    } else if (e.type === 'dragleave') {
      setIsDragging(false);
    }
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onFileDrop(e.dataTransfer.files[0]);
    }
  }, [onFileDrop]);

  return (
    <div
      className="w-full h-32 border-2 border-dashed rounded-lg flex flex-col items-center justify-center cursor-pointer transition-colors"
      style={{
        borderColor: isDragging ? 'var(--primary)' : 'var(--border)',
        backgroundColor: isDragging ? 'rgba(108, 60, 225, 0.08)' : 'var(--bg-secondary)',
      }}
      onDragEnter={handleDrag}
      onDragLeave={handleDrag}
      onDragOver={handleDrag}
      onDrop={handleDrop}
      onClick={() => document.getElementById('fileUpload').click()}
    >
      <Upload
        className="w-8 h-8 mb-2"
        style={{ color: isDragging ? 'var(--primary)' : 'var(--text-secondary)' }}
      />
      <span style={{ color: 'var(--text-secondary)' }}>
        Drop a file here or click to browse — PDF, DOCX, TXT
      </span>
      <input
        id="fileUpload"
        type="file"
        className="hidden"
        accept=".pdf,.docx,.txt"
        onChange={(e) => {
          if (e.target.files && e.target.files[0]) onFileDrop(e.target.files[0]);
        }}
      />
    </div>
  );
};
