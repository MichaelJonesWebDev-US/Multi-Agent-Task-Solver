# Multi-Agent Request System

A modern React application that demonstrates a multi-agent processing
system with real-time progress tracking and elegant animations.

## Overview

This project simulates a sophisticated business request processing
system where three specialized AI agents work sequentially to handle
user requests. The interface provides real-time visibility into each
agent's progress through animated visualizations and a detailed
timeline.

## Features

-   **Real-time Processing Visualization**: Watch agents process
    requests with live progress indicators\
-   **Three Specialized Agents**: Planning, Execution, and Aggregation
    agents each handle specific tasks\
-   **Interactive Timeline**: Chronological tracking of all processing
    events with timestamps\
-   **Smooth Animations**: Elegant transitions and progress animations
    for enhanced user experience\
-   **Error Handling**: Comprehensive error recovery with retry
    functionality\
-   **Responsive Design**: Works seamlessly across desktop and mobile
    devices\
-   **Form Validation**: Prevents empty submissions with clear user
    feedback

## Technology Stack

-   **Frontend**: React 18 with modern hooks\
-   **Styling**: Custom CSS with CSS-in-JS approach\
-   **Animations**: CSS transitions and keyframe animations\
-   **State Management**: React useState and useEffect hooks\
-   **Real-time Updates**: Simulated Server-Sent Events (SSE)

## Project Structure

    src/
      components/
        AgentStatus.js      # Individual agent status cards
        ProgressBar.js      # Animated progress indicators
        RequestForm.js      # User input form with validation
        Timeline.js         # Processing history timeline
      services/
        mockAgentService.js # Agent processing simulation
        sseService.js       # Mock SSE implementation
      App.js               # Main application component
      App.css              # Comprehensive styling
      index.js             # Application entry point
      index.css            # Global styles

## Getting Started

### Prerequisites

-   Node.js (v14 or higher)\
-   npm or yarn package manager

### Installation

``` bash
# Clone or download the project files
npm install

# Start the development server
npm start

# Open your browser and navigate to http://localhost:3000
```

### Using CodeSandbox

Alternatively, you can run this project directly in CodeSandbox by
creating a new React sandbox and replacing the default files with the
provided code.

## How to Use

1.  **Submit a Request**: Enter your business request in the text area
    -   Example: "Analyze our Q3 sales data and provide marketing
        recommendations"\
2.  **Monitor Progress**: Watch the three agents process your request
    sequentially
    -   Planning Agent (Orange): Analyzes and plans the approach\
    -   Execution Agent (Blue): Processes the main tasks\
    -   Aggregation Agent (Green): Compiles and presents results\
3.  **View Timeline**: Follow the detailed processing history with
    timestamps\
4.  **Review Results**: See the final compiled analysis and
    recommendations

## Error Testing

-   **Trigger Validation Error**: Submit the form without any text to
    see form validation\
-   **Simulate Processing Error**: Include the word "error" in your
    request to trigger a simulated processing failure\
-   **Use Retry Function**: Click "Try Again" to reset the system after
    any error

## Design Philosophy

-   **Visual Clarity**: Clean, intuitive interface that clearly
    communicates system status\
-   **Smooth Transitions**: Elegant animations that enhance without
    distracting\
-   **Progressive Disclosure**: Information revealed at appropriate
    times during processing\
-   **User Confidence**: Clear error states and recovery paths\
-   **Responsive Design**: Consistent experience across device sizes

## Customization

-   **Processing Times**: Adjust delays in `mockAgentService.js`\
-   **Styling**: Modify `App.css` for different visual themes\
-   **Agents**: Add or modify agent functionality in the service layer\
-   **Animations**: Tweak CSS animations for different effects

## Performance Considerations

-   Efficient state management prevents unnecessary re-renders\
-   CSS animations use GPU acceleration for smooth performance\
-   Modular component structure enables code splitting if needed

## Browser Support

This application supports all modern browsers including:\
- Chrome 90+\
- Firefox 88+\
- Safari 14+\
- Edge 90+

## Future Enhancements

-   Real backend integration with actual WebSockets/SSE\
-   Parallel agent processing capabilities\
-   Request history and persistence\
-   Advanced visualization options\
-   Export functionality for results\
-   Multi-request processing queue

## License

This project is available for educational and demonstration purposes.
Feel free to modify and extend it for your own needs.

## Contributing

While this is primarily a demonstration project, suggestions and
improvements are welcome through issue reporting or pull requests.
