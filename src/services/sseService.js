// Service to handle Server-Sent Events (SSE) connection
export const setupSSEConnection = (onMessageCallback) => {
  // In a real application, this would connect to an actual SSE endpoint
  // For this mock implementation, we'll return a mock EventSource object

  const mockEventSource = {
    onmessage: null,
    close: () => {},
  };

  // Set up the callback for messages
  mockEventSource.onmessage = onMessageCallback;

  return mockEventSource;
};
