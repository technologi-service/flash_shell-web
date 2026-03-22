"use client";

import { useEffect, useRef, useCallback, useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";
const SEND_INTERVAL = 12_000; // 12 seconds

export function useGeolocation(active: boolean) {
  const [position, setPosition] = useState<{ lat: number; lng: number } | null>(
    null,
  );
  const [error, setError] = useState<string | null>(null);
  const watchIdRef = useRef<number | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const positionRef = useRef<{ lat: number; lng: number } | null>(null);

  const sendLocation = useCallback(async (lat: number, lng: number) => {
    try {
      await fetch("/api/proxy/couriers/location", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lat, lng }),
      });
    } catch {
      // silently fail, will retry on next interval
    }
  }, []);

  useEffect(() => {
    if (!active || !navigator.geolocation) {
      if (!navigator.geolocation) setError("Geolocalización no disponible");
      return;
    }

    watchIdRef.current = navigator.geolocation.watchPosition(
      (pos) => {
        const coords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setPosition(coords);
        positionRef.current = coords;
        setError(null);
      },
      (err) => setError(err.message),
      { enableHighAccuracy: true },
    );

    // Send location periodically
    intervalRef.current = setInterval(() => {
      if (positionRef.current) {
        sendLocation(positionRef.current.lat, positionRef.current.lng);
      }
    }, SEND_INTERVAL);

    return () => {
      if (watchIdRef.current !== null) {
        navigator.geolocation.clearWatch(watchIdRef.current);
      }
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [active, sendLocation]);

  return { position, error };
}
