# LiveDataViewer - Real-Time Data Stream Monitor

A real-time data visualization application that demonstrates handling of high-frequency WebSocket streams (200 messages/second) with React and Node.js.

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
LiveDataViewer/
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