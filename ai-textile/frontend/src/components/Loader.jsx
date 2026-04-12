export default function Loader({ isLoading, text = 'Processing images...' }) {
  if (!isLoading) return null;

  return (
    <div className="loader-overlay">
      <div className="spinner"></div>
      <div className="loader-text">{text}</div>
    </div>
  );
}
