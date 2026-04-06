import { useEffect, useState } from 'react';

export default function ImagePreview({ files, onRemove }) {
  const [previews, setPreviews] = useState([]);

  useEffect(() => {
    // Generate object URLs for the selected files
    const objectUrls = files.map((file) => URL.createObjectURL(file));
    setPreviews(objectUrls);

    // Cleanup URLs vertically on unmount or when files change
    return () => {
      objectUrls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [files]);

  if (!files || files.length === 0) return null;

  return (
    <div className="preview-grid">
      {previews.map((preview, index) => (
        <div key={preview} className="preview-item">
          <img src={preview} alt={`preview-${index}`} />
          <button
            type="button"
            className="remove-btn"
            onClick={() => onRemove(index)}
            aria-label="Remove image"
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
}
