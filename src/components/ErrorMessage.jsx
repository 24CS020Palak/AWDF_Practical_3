function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error-card">
      <div className="error-icon">⚠️</div>
      <h3 className="error-title">Something went wrong</h3>
      <p className="error-description">{message}</p>
      {onRetry && (
        <button type="button" className="btn btn-retry" onClick={onRetry}>
          🔄 Retry
        </button>
      )}
    </div>
  );
}

export default ErrorMessage;
