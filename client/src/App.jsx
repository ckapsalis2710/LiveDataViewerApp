import { useState, useCallback } from 'react';
import { useWebSocket } from './hooks/useWebSocket';
import { useDataBuffer } from './hooks/useDataBuffer';
import { DataTable } from './components/DataTable';

// WebSocket URL adapts to environment (production vs development)
const WS_URL = window.location.hostname === 'localhost'
? 'ws://localhost:8888/socket'            // Development (local)
: `wss://${window.location.host}/socket`;  // Production (Render)

function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [isManuallyDisconnected, setIsManuallyDisconnected] = useState(false);
  const { rows, addData, clearRows, togglePause, isPaused } = useDataBuffer();
  
  const handleMessage = useCallback((data) => {
    addData(data);
  }, [addData]);
  
  const shouldConnect = hasEntered && !isManuallyDisconnected;
  const { isConnected, disconnect, connect } = useWebSocket(
    shouldConnect ? WS_URL : null,
    handleMessage
  );
  
  const handleEntryConnect = () => {
    setHasEntered(true);
    setIsManuallyDisconnected(false);
  };
  
  const handleToggleConnection = () => {
    if (isConnected) {
      disconnect();
      setIsManuallyDisconnected(true);
    } else {
      setIsManuallyDisconnected(false);
      connect();
    }
  };
  
  const handleExit = () => {
    disconnect();
    setIsManuallyDisconnected(false);
    setHasEntered(false);
  };
  
  // AI advice sought on: Tailwind CSS layout for minimal centered design
  // Entry page
  if (!hasEntered) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center">
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 max-w-md w-full text-center border border-white/20">
          <div className="text-6xl mb-4">📊</div>
          <h1 className="text-3xl font-light text-white mb-2">LiveDataViewer</h1>
          <p className="text-slate-300 mb-8 text-sm">Real-time data stream monitor</p>
          <button
            onClick={handleEntryConnect}
            className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-6 rounded-full transition-colors"
          >
            Connect & Start Monitoring →
          </button>
          <div className="mt-6 text-xs text-slate-400">
            <p>ws://localhost:8888/socket | 200 msg/sec | 100ms batch</p>
          </div>
        </div>
      </div>
    );
  }
  
  // AI advice sought on: Connection toggle logic (single button for Connect/Disconnect)
  // Dashboard
  return (
    <div className="min-h-screen bg-slate-100">
      <div className="max-w-[34rem] mx-auto px-4 py-6">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-light text-slate-700">LiveDataViewer</h1>
          <p className="text-xs text-slate-400">real-time data stream</p>
        </div>
        
        {/* Button groups */}
        <div className="flex justify-between items-center mb-4">
          {/* Data group buttons */}
          <div className="flex gap-2">
            <button
              onClick={togglePause}
              className={`px-3 py-1.5 text-sm rounded-md transition-colors ${
                isPaused 
                  ? 'bg-emerald-500 hover:bg-emerald-600 text-white' 
                  : 'bg-slate-500 hover:bg-slate-600 text-white'
              }`}
            >
              {isPaused ? 'Resume' : 'Pause'}
            </button>
            <button
              onClick={clearRows}
              className="px-3 py-1.5 text-sm rounded-md bg-slate-500 hover:bg-slate-600 text-white transition-colors"
            >
              Clear
            </button>
          </div>
          
          {/* Connection group buttons */}
          <div className="flex gap-2">
            <button
              onClick={handleToggleConnection}
              className={`px-3 py-1.5 text-sm rounded-md transition-colors ${
                isConnected
                  ? 'bg-orange-500 hover:bg-orange-600 text-white'
                  : 'bg-green-500 hover:bg-green-600 text-white'
              }`}
            >
              {isConnected ? 'Disconnect' : 'Connect'}
            </button>
            <button
              onClick={handleExit}
              className="px-3 py-1.5 text-sm rounded-md bg-red-500 hover:bg-red-600 text-white transition-colors"
            >
              Exit
            </button>
          </div>
        </div>
        
        <div className="flex justify-between items-center bg-white rounded-lg px-4 py-2 mb-4 text-sm shadow-sm border border-slate-200">
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
            <span className="text-slate-600">{isConnected ? 'Connected' : 'Disconnected'}</span>
          </div>
          <div className="flex gap-4 text-slate-500">
            <div className="flex items-center gap-1">
              <span className="text-slate-400">⚡</span>
              <span className="font-mono">~20</span>
              <span className="text-slate-400 text-xs">per batch</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-slate-400">📊</span>
              <span className="font-mono">{rows.length}</span>
              <span className="text-slate-400 text-xs">rows</span>
              <span className="text-slate-300">(max 300)</span>
            </div>
          </div>
        </div>
        
        {/* Table */}
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
          <DataTable rows={rows} />
        </div>
        
        {/* Disconnection banner */}
        {!isConnected && hasEntered && !isManuallyDisconnected && (
          <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-amber-600 text-white px-4 py-2 rounded-full text-sm shadow-lg">
            ⚠️ Connection lost — reconnecting...
          </div>
        )}
      </div>
    </div>
  );
}

export default App;