// AI advice sought on: WebSocket server setup
const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const path = require('path');

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server, path: '/socket' });

let globalId = 0;

function generateRandomData() {
  return {
    id: ++globalId,
    value: parseFloat((Math.random() * 100).toFixed(4)),
    timestamp: Date.now()
  };
}

wss.on('connection', (ws) => {
  console.log('WebSocket client connected');
  
  const interval = setInterval(() => {
    if (ws.readyState === WebSocket.OPEN) {
      const data = generateRandomData();
      ws.send(JSON.stringify(data));
    }
  }, 5);
  
  ws.on('close', () => {
    console.log('WebSocket client disconnected');
    clearInterval(interval);
  });
  
  ws.on('error', (error) => {
    console.error('WebSocket error:', error);
  });
});

// Serve static files from React build
app.use(express.static(path.join(__dirname, '../client/dist')));

// For all other routes (except WebSocket), serve index.html
app.use((req, res, next) => {
  if (req.path === '/socket') {
    return next();
  }
  res.sendFile(path.join(__dirname, '../client/dist', 'index.html'));
});

const PORT = process.env.PORT || 8888;
// Listen on all network interfaces ('0.0.0.0')
server.listen(PORT, '0.0.0.0', () => {
  // RENDER_EXTERNAL_HOSTNAME is set by Render for production deployments
  const host = process.env.RENDER_EXTERNAL_HOSTNAME || 'localhost';
  console.log(`Server running on port ${PORT}`);
  console.log(`App URL: https://${host}`);
  console.log(`WebSocket endpoint: wss://${host}/socket`);
  console.log(`Data generation: 5ms interval (200 messages/sec)`);
});