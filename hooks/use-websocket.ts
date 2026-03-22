"use client";

import { useEffect, useRef, useCallback, useState } from "react";
import type { WsMessage } from "@/lib/types";

const WS_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/^http/, "ws") ??
  "ws://localhost:3001";
const PING_INTERVAL = 30_000;
const RECONNECT_DELAY = 3_000;

export function useWebSocket(
  channel: string | null,
  onEvent: (event: WsMessage) => void,
) {
  const wsRef = useRef<WebSocket | null>(null);
  const onEventRef = useRef(onEvent);
  const [isConnected, setIsConnected] = useState(false);

  onEventRef.current = onEvent;

  const connect = useCallback(() => {
    if (!channel) return;

    const ws = new WebSocket(`${WS_URL}/ws/${channel}`);
    wsRef.current = ws;

    ws.onopen = () => setIsConnected(true);

    ws.onclose = () => {
      setIsConnected(false);
      setTimeout(() => connect(), RECONNECT_DELAY);
    };

    ws.onerror = () => ws.close();

    ws.onmessage = (msg) => {
      if (msg.data === "pong") return;
      try {
        const data = JSON.parse(msg.data) as WsMessage;
        onEventRef.current(data);
      } catch {
        // ignore non-JSON messages
      }
    };

    const pingId = setInterval(() => {
      if (ws.readyState === WebSocket.OPEN) ws.send("ping");
    }, PING_INTERVAL);

    return () => {
      clearInterval(pingId);
    };
  }, [channel]);

  useEffect(() => {
    const cleanupPing = connect();
    return () => {
      cleanupPing?.();
      if (wsRef.current) {
        wsRef.current.onclose = null; // prevent reconnect on unmount
        wsRef.current.close();
      }
    };
  }, [connect]);

  return { isConnected };
}
