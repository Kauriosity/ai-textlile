"use client";

import { useState, useRef } from 'react';
import ImagePreview from './ImagePreview';
import Loader from './Loader';
import { uploadImages } from '../services/api';
import { useAppContext } from '../context/AppContext';
import { useRouter } from 'next/navigation';

export default function UploadForm() {
  const [files, setFiles] = useState([]);
  const [garmentType, setGarmentType] = useState('shirt');
  const [isHovering, setIsHovering] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);
  
  const { setResultData } = useAppContext();
  const router = useRouter();

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsHovering(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsHovering(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsHovering(false);
    
    if (e.dataTransfer.files) {
      handleFiles(Array.from(e.dataTransfer.files));
    }
  };

  const handleFileInput = (e) => {
    if (e.target.files) {
      handleFiles(Array.from(e.target.files));
    }
  };

  const handleFiles = (newFiles) => {
    setError(null);
    const validFiles = newFiles.filter(file => file.type.startsWith('image/'));
    
    if (validFiles.length !== newFiles.length) {
      setError('Please upload only image files.');
    }

    setFiles(prev => {
      const combined = [...prev, ...validFiles];
      if (combined.length > 5) {
        setError('Maximum 5 images allowed. Extra images were ignored.');
        return combined.slice(0, 5);
      }
      return combined;
    });
  };

  const removeFile = (indexToRemove) => {
    setFiles(prev => prev.filter((_, index) => index !== indexToRemove));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    
    if (files.length === 0) {
      setError('Please upload at least one image.');
      return;
    }

    try {
      setLoading(true);
      const data = await uploadImages(files, garmentType);
      
      // Assume API returns { success: true, data: { ... } } based on backend
      if (data && data.success) {
        setResultData(data.data);
        router.push('/result');
      } else {
        throw new Error(data.error || 'Unknown server error');
      }
    } catch (err) {
      console.error(err);
      setError(err.message || 'Failed to generate design. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="glass-card">
        <div className="form-group">
          <label className="form-label" htmlFor="garmentType">
            Select Garment Type
          </label>
          <select 
            id="garmentType"
            className="form-select"
            value={garmentType}
            onChange={(e) => setGarmentType(e.target.value)}
          >
            <option value="shirt">Shirt</option>
            <option value="dress">Dress</option>
            <option value="bag">Bag</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">
            Upload Textiles (1-5 images)
          </label>
          
          <div 
            className={`dropzone ${isHovering ? 'active' : ''}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
          >
            <input 
              type="file" 
              multiple 
              accept="image/*" 
              className="hidden-input" 
              ref={fileInputRef}
              onChange={handleFileInput}
              style={{ display: 'none' }}
            />
            <svg 
              className="upload-icon" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
            </svg>
            <p style={{ color: 'var(--text-secondary)' }}>
              Click or drag images here to upload
            </p>
          </div>

          <ImagePreview files={files} onRemove={removeFile} />
          
          {error && <div className="error-msg">{error}</div>}
        </div>

        <button 
          type="submit" 
          className="btn btn-primary"
          disabled={loading || files.length === 0}
        >
          {loading ? 'Processing...' : 'Generate Upcycled Design'}
        </button>  
      </form>
      <Loader isLoading={loading} text="Analyzing fabrics & generating design..." />
    </>
  );
}
