# LiveDataViewerApp

A real-time data stream monitoring dashboard built with React and Node.js. This project demonstrates how to handle a high-frequency WebSocket stream (200 messages/second) efficiently using batching and optimized React rendering.

## 🚀 Why This Project

This application was created to solve a common challenge in modern web development: **processing and displaying high-frequency real-time data without freezing the UI or causing performance issues**. It simulates a financial data feed or live sensor stream, updating a table 10 times per second while maintaining smooth scrolling and user interaction.

## 🛠️ Key Features

- **High-Frequency Data Stream:** WebSocket server sends 200 messages per second (5ms interval) to simulate real-world load.
- **Efficient Batching:** Uses a buffering mechanism to group incoming messages, reducing React state updates from 200/sec to just 10/sec.
- **Optimized Rendering:** Leverages `useRef`, `useCallback`, `useMemo`, and AG Grid's virtual scrolling to prevent unnecessary re-renders and ensure a smooth UI.
- **Interactive Table:** AG Grid table with sorting, resizable columns, and virtual scrolling for handling large datasets.
- **Connection Management:** Manual connect/disconnect controls and automatic reconnection for unexpected disconnections.

## Prerequisites

- Node.js (v22.12.0 or later)
- npm

## Installation & Running

### 1. Install Server Dependencies

```bash
cd server
npm install
```

### 2. Install Client Dependencies

```bash
cd client
npm install
```

### 3. Build the React Application

```bash
cd client
npm run build
```

### 4. Start the Server

```bash
cd server
npm start
```

### 5. Access the Application

Open your browser and navigate to: http://localhost:8888

## How It Works

1. Click **"Connect & Start Monitoring"** to enter the dashboard
2. Real-time data streams from the WebSocket and fills the table
3. Available controls:
   - **Pause/Resume** – Stop/continue adding new data to the table
   - **Clear** – Empty the table
   - **Disconnect/Connect** – Close/reopen the WebSocket connection (rows remain)
   - **Exit** – Close connection and return to entry page

## Technical Specifications

| Feature | Value |
|---|---|
| WebSocket Data Rate | 200 messages/second (5ms interval) |
| Batch Processing | 100ms intervals (10 UI updates/second) |
| Maximum Rows | 300 (circular buffer) |
| Table Library | AG Grid with virtual scrolling |
| Styling | Tailwind CSS + AG Grid themeQuartz |

## Development Mode (with Hot Reload)

```bash
# Terminal 1 - Server
cd server
npm run dev

# Terminal 2 - React Dev Server
cd client
npm run dev
```

Then access the application at: http://localhost:5173

## Project Structure

```
LiveDataViewerApp/
├── server/
│   ├── server.js
│   └── package.json
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── hooks/
│   │   │   ├── useWebSocket.js
│   │   │   └── useDataBuffer.js
│   │   └── components/
│   │       └── DataTable.jsx
│   └── package.json
├── README.md
└── APPROACH.md
```

## Technologies Used

- **Backend:** Node.js + Express + WebSocket (`ws` library)
- **Frontend:** React 18 + Vite
- **Table:** AG Grid with themeQuartz theming
- **Styling:** Tailwind CSS
- **State Management:** React hooks (`useState`, `useEffect`, `useRef`, `useCallback`, `useMemo`)

## 🔮 Next Steps / Improvements

- **Add TypeScript:** To improve type safety and code maintainability.
- **Performance Optimization:** Further fine-tune the table scrolling performance during rapid updates by using `immutableData` in AG Grid.
- **Enhanced Data Visualization:** Add charts or graphs to complement the table view.
- **Persistent Storage:** Save the received data to a database for historical analysis.
