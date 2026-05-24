function Results({ data }) {
  if (!data) return null;

  return (
    <div className="card">
      <h2>Converted Area</h2>

      <div className="result-grid">
        {Object.entries(data).map(([key, value]) => (
          <div key={key}>
            <strong>{key.toUpperCase()}:</strong> {value.toFixed(4)}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Results;
