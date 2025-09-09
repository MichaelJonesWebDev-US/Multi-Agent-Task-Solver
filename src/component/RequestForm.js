import React, { useState } from "react";

const RequestForm = ({ onSubmit, onRetry, hasError }) => {
  const [requestText, setRequestText] = useState("");
  const [showError, setShowError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (requestText.trim()) {
      setShowError(false);
      onSubmit(requestText);
    } else {
      setShowError(true);
    }
  };

  const handleChange = (e) => {
    setRequestText(e.target.value);
    if (e.target.value.trim() && showError) {
      setShowError(false);
    }
  };

  return (
    <div className="request-form">
      <h2>Submit Business Request</h2>

      {showError && (
        <div className="error-message">
          Please enter a business request before submitting.
        </div>
      )}

      {hasError && (
        <div className="error-message">
          There was an error processing your request. Please try again.
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="request">Describe your business needs:</label>
          <textarea
            id="request"
            value={requestText}
            onChange={handleChange}
            placeholder="Example: Analyze our Q3 sales data and provide marketing recommendations..."
            rows={5}
          />
        </div>
        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            Process Request
          </button>
          {hasError && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onRetry}
            >
              Try Again
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default RequestForm;
