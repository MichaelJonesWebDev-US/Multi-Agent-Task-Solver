import React, { useState } from "react";
import RequestForm from "./component/RequestForm";
import AgentStatus from "./component/AgentStatus";
import Timeline from "./component/TimeLine";
import { mockAgentSystem } from "./services/mockAgentService";
import { setupSSEConnection } from "./services/sseService";
import "./App.css";

function App() {
  const [agents, setAgents] = useState([]);
  const [requestStatus, setRequestStatus] = useState("idle");
  const [finalResult, setFinalResult] = useState(null);
  const [timelineEvents, setTimelineEvents] = useState([]);

  const handleSubmitRequest = async (requestText) => {
    setRequestStatus("processing");
    setFinalResult(null);
    setTimelineEvents([
      {
        type: "info",
        message: "Request received and queued for processing",
        timestamp: new Date(),
      },
    ]);

    const eventSource = setupSSEConnection((event) => {
      const data = JSON.parse(event.data);

      if (data.type === "agent_update") {
        setAgents((prev) =>
          prev.map((agent) =>
            agent.id === data.agent.id ? { ...agent, ...data.agent } : agent
          )
        );

        setTimelineEvents((prev) => [
          ...prev,
          {
            type: "agent_update",
            message: `${data.agent.name}: ${data.agent.status}`,
            timestamp: new Date(),
          },
        ]);
      }

      if (data.type === "final_result") {
        setFinalResult(data.result);
        setRequestStatus("completed");
        setTimelineEvents((prev) => [
          ...prev,
          {
            type: "success",
            message: "Request completed successfully",
            timestamp: new Date(),
          },
        ]);
        eventSource.close();
      }

      if (data.type === "error") {
        setRequestStatus("error");
        setTimelineEvents((prev) => [
          ...prev,
          {
            type: "error",
            message: data.message,
            timestamp: new Date(),
          },
        ]);
        eventSource.close();
      }
    });

    const initialAgents = [
      { id: 1, name: "Planning Agent", status: "pending", progress: 0 },
      { id: 2, name: "Execution Agent", status: "pending", progress: 0 },
      { id: 3, name: "Aggregation Agent", status: "pending", progress: 0 },
    ];

    setAgents(initialAgents);

    try {
      await mockAgentSystem(requestText, eventSource);
    } catch (error) {
      setRequestStatus("error");
      setTimelineEvents((prev) => [
        ...prev,
        {
          type: "error",
          message: `Processing error: ${error.message}`,
          timestamp: new Date(),
        },
      ]);
      eventSource.close();
    }
  };

  const handleRetry = () => {
    setRequestStatus("idle");
    setAgents([]);
    setTimelineEvents([]);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Multi-Agent Request System</h1>
        <p>
          Submit your business request and watch our AI agents process it in
          real-time
        </p>
      </header>

      <main className="app-main">
        {requestStatus === "idle" || requestStatus === "error" ? (
          <RequestForm
            onSubmit={handleSubmitRequest}
            onRetry={handleRetry}
            hasError={requestStatus === "error"}
          />
        ) : null}

        {requestStatus === "processing" || requestStatus === "completed" ? (
          <>
            <div className="status-container">
              <h2>Agent Status</h2>
              <p className="section-description">
                Tracking progress of each specialized agent
              </p>
              <div className="agents-grid">
                {agents.map((agent) => (
                  <AgentStatus key={agent.id} agent={agent} />
                ))}
              </div>
            </div>

            <div className="timeline-container">
              <h2>Processing Timeline</h2>
              <p className="section-description">
                Real-time updates of your request journey
              </p>
              <Timeline events={timelineEvents} />
            </div>
          </>
        ) : null}

        {finalResult && (
          <div className="result-container">
            <h2>Analysis Results</h2>
            <p className="section-description">
              Your processed request with insights
            </p>
            <div className="result-content">{finalResult}</div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
