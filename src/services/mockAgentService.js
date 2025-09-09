// Mock service to simulate agent processing
export const mockAgentSystem = async (requestText, eventSource) => {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  // Simulate planning agent
  simulateAgentUpdate(eventSource, {
    id: 1,
    name: "Planning Agent",
    status: "processing",
    progress: 0,
  });

  for (let i = 0; i <= 100; i += 10) {
    await new Promise((resolve) => setTimeout(resolve, 200));
    simulateAgentUpdate(eventSource, {
      id: 1,
      name: "Planning Agent",
      status: "processing",
      progress: i,
    });
  }

  simulateAgentUpdate(eventSource, {
    id: 1,
    name: "Planning Agent",
    status: "completed",
    progress: 100,
  });

  // Simulate execution agent
  simulateAgentUpdate(eventSource, {
    id: 2,
    name: "Execution Agent",
    status: "processing",
    progress: 0,
  });

  for (let i = 0; i <= 100; i += 20) {
    await new Promise((resolve) => setTimeout(resolve, 300));
    simulateAgentUpdate(eventSource, {
      id: 2,
      name: "Execution Agent",
      status: "processing",
      progress: i,
    });
  }

  simulateAgentUpdate(eventSource, {
    id: 2,
    name: "Execution Agent",
    status: "completed",
    progress: 100,
  });

  // Simulate aggregation agent
  simulateAgentUpdate(eventSource, {
    id: 3,
    name: "Aggregation Agent",
    status: "processing",
    progress: 0,
  });

  for (let i = 0; i <= 100; i += 25) {
    await new Promise((resolve) => setTimeout(resolve, 250));
    simulateAgentUpdate(eventSource, {
      id: 3,
      name: "Aggregation Agent",
      status: "processing",
      progress: i,
    });
  }

  simulateAgentUpdate(eventSource, {
    id: 3,
    name: "Aggregation Agent",
    status: "completed",
    progress: 100,
  });

  // Simulate final result
  await new Promise((resolve) => setTimeout(resolve, 500));

  // Send final result
  const event = new MessageEvent("message", {
    data: JSON.stringify({
      type: "final_result",
      result: `Processed request: "${requestText}"\n\nGenerated comprehensive business analysis with actionable insights and recommendations. All agents completed their tasks successfully.`,
    }),
  });

  eventSource.onmessage(event);
};

const simulateAgentUpdate = (eventSource, agentData) => {
  const event = new MessageEvent("message", {
    data: JSON.stringify({
      type: "agent_update",
      agent: agentData,
    }),
  });

  eventSource.onmessage(event);
};
