// AI advice sought on: WebSocket reconnect strategy with manual disconnect flag
import { useState, useEffect, useRef, useCallback } from 'react';

export function useWebSocket(url, onMessage) {
  const [isConnected, setIsConnected] = useState(false);
  const wsRef = useRef(null);
  const reconnectTimeoutRef = useRef(null);
  const onMessageRef = useRef(onMessage);
  const isManualDisconnectRef = useRef(false);  

  useEffect(() => {
    onMessageRef.current = onMessage;
  }, [onMessage]);

  const connect = useCallback(() => {
    if (!url) return;
    
    if (isManualDisconnectRef.current) return;
    
    if (wsRef.current?.readyState === WebSocket.OPEN) return;
    
    const ws = new WebSocket(url);
    
    ws.onopen = () => {
      console.log('WebSocket connected');
      setIsConnected(true);
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
        reconnectTimeoutRef.current = null;
      }
    };
    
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
    
    ws.onerror = (error) => {
      console.error('WebSocket error:', error);
      setIsConnected(false);
    };
    
    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        onMessageRef.current(data);
      } catch (err) {
        console.error('Failed to parse message:', err);
      }
    };
    
    wsRef.current = ws;
  }, [url]);

  const disconnect = useCallback(() => {
    console.log('Manual disconnect - stopping all reconnection attempts');
    isManualDisconnectRef.current = true;
    
    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current);
      reconnectTimeoutRef.current = null;
    }
    
    if (wsRef.current) {
      wsRef.current.close();
      wsRef.current = null;
    }
    
    setIsConnected(false);
  }, []);

  useEffect(() => {
    if (url) { // new url, new connection
      isManualDisconnectRef.current = false;
      connect();
    }
    
    return () => {
      // Cleanup
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
        reconnectTimeoutRef.current = null;
      }
      
      if (wsRef.current) {
        wsRef.current.close();
        wsRef.current = null;
      }
    };
  }, [url, connect]);

  return { isConnected, disconnect, connect };
}