import React, { useState } from "react";

const RequestForm = ({ onSubmit, onRetry, hasError }) => {
  const [requestText, setRequestText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (requestText.trim()) {
      onSubmit(requestText);
    }
  };

  return (
    <div className="request-form">
      <h2>Submit Business Request</h2>
      {hasError && (
        <div
          className="error-message"
          style={{
            color: "#e74c3c",
            padding: "10px",
            backgroundColor: "#fadbd8",
            borderRadius: "4px",
            marginBottom: "15px",
          }}
        >
          There was an error processing your request. Please try again.
        </div>
      )}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="request">Enter your business request:</label>
          <textarea
            id="request"
            value={requestText}
            onChange={(e) => setRequestText(e.target.value)}
            placeholder="Describe your business request here..."
          />
        </div>
        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            Submit Request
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
