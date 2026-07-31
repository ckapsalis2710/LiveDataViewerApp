# Technical Approach – LiveDataViewerApp

## Overview

This application demonstrates handling of high-frequency real-time data (200 messages/second) through a WebSocket connection, displaying the data in an interactive AG Grid table while maintaining smooth UI performance.

## 1. Handling High-Frequency WebSocket Updates

The client receives 200 messages per second, which creates two problems. React state updates 200 times per second would freeze the UI and DOM updates 200 times per second would cause constant re-renders and flickering. The solution uses a batching mechanism. Instead of updating the state for every single message, I implemented a batching mechanism:

```javascript
const bufferRef = useRef([]);
const addData = (data) => bufferRef.current.push(data);

setInterval(() => {
  const batch = [...bufferRef.current];
  bufferRef.current = [];
  setRows(prev => [...prev, ...batch]);
}, 100);
```

Which results in having only 10 UI updates/second instead of 200, while receiving all the data.

Receiving 200 msg/sec means that each batch contains ~20 messages. With a 100ms batch interval we have 10 updates/sec, which is smooth for human perception.

## 2. Preventing Unnecessary Re-renders

To prevent unnecessary re-renders I followed common React practices, applying the following React hooks:

### `useRef` for Non-Rendering Data

```javascript
const wsRef = useRef(null);
const bufferRef = useRef([]);
const reconnectTimeoutRef = useRef(null);
```

Changes to these refs do not cause re-renders.

### `useCallback` for Stable Functions

```javascript
const connect = useCallback(() => { ... }, [url]);
const disconnect = useCallback(() => { ... }, []);
const addData = useCallback((data) => { ... }, [isPaused]);
```

### `useMemo` for Expensive Calculations

```javascript
const columnDefs = useMemo(() => [
  { field: 'id', headerName: 'ID', sortable: true, flex: 1 },
  { field: 'value', headerName: 'Value', sortable: true, flex: 2 },
], []);
```

### AG Grid Virtual Scrolling

AG Grid renders only visible rows (30–40) instead of all 300 rows.

### Circular Buffer

```javascript
setRows(prev => {
  const newRows = [...prev, ...batch];
  if (newRows.length > MAX_ROWS) {
    return newRows.slice(-MAX_ROWS);
  }
  return newRows;
});
```

This prevents memory leaks and keeps the DOM size manageable.

## 3. Connection and Disconnection Handling

There are two cases for connection and disconnection handling. The first applies to the error message appearing if the connection to the server fails — in that case, a `setTimeout` mechanism is applied for reconnection. The second applies to the UI through the Connect/Disconnect button, which is the manual mechanism to connect/disconnect from the WebSocket, using a manual disconnect flag:

```javascript
const isManualDisconnectRef = useRef(false);
```

This flag controls the behavior of the connect and disconnect functions:

```javascript
const connect = useCallback(() => {
  if (!url) return;
  if (isManualDisconnectRef.current) return;

  // ...

  ws.onclose = (event) => {
    console.log('WebSocket disconnected.');
    setIsConnected(false);

    if (!isManualDisconnectRef.current && url) {
      reconnectTimeoutRef.current = setTimeout(() => {
        connect();
      }, 1000);
    } else {
      console.log('Reconnect disabled (manual disconnect)');
    }
  };
}, [url]);

const disconnect = useCallback(() => {
  isManualDisconnectRef.current = true;
  if (reconnectTimeoutRef.current) clearTimeout(reconnectTimeoutRef.current);
  if (wsRef.current) wsRef.current.close();
  setIsConnected(false);
}, []);
```

Also, on the unmount of `useWebSocket`, when you exit the app to the home page, a cleanup mechanism resets values to close the connection cleanly.
