export default function ResultCard({ data }) {
  if (!data) return null;

  const { garment_type, predictions, generated_image } = data;

  return (
    <div className="glass-card result-layout">
      {/* Generated Image Column */}
      <div className="result-img-col">
        <h3 className="form-label" style={{ marginBottom: '1rem', color: '#fff' }}>
          Upcycled Design ({garment_type})
        </h3>
        <div className="result-image-box">
          <img 
            src={`data:image/png;base64,${generated_image}`} 
            alt={`Generated ${garment_type} design`} 
          />
        </div>
      </div>

      {/* Predictions Column */}
      <div className="result-details-col">
        <h3 className="form-label" style={{ marginBottom: '1rem', color: '#fff' }}>
          Fabric Analysis
        </h3>
        
        <div className="predictions-list">
          {predictions && predictions.map((item, index) => (
            <div key={index} className="prediction-item">
              <span className="prediction-file" title={item.filename}>
                {item.filename.length > 20 
                  ? item.filename.substring(0, 20) + '...' 
                  : item.filename}
              </span>
              <span className="prediction-fabric">
                {item.prediction}
              </span>
            </div>
          ))}
        </div>

        <div className="page-actions" style={{ marginTop: 'auto', textAlign: 'left' }}>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>
            The AI has successfully analyzed your uploaded textiles and generated a cohesive patchwork design based on complementary fabrics.
          </p>
        </div>
      </div>
    </div>
  );
}
