"use client";

import { useEffect, useRef, useState } from "react";

export interface Notification {
  id: string;
  unitCode: string;
  ownerPhone: string;
  submittedBy?: { fullName: string };
  createdAt: string;
}

export function useNotifications(enabled: boolean) {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unread, setUnread] = useState(0);
  const esRef = useRef<EventSource | null>(null);

  useEffect(() => {
    if (!enabled) return;
    // wait for localStorage to be available
    const token = localStorage.getItem("sira_token");
    if (!token) return;

    // close any existing connection
    esRef.current?.close();

    const base = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api";
    const url = `${base}/operations/stream?token=${encodeURIComponent(token)}`;
    const es = new EventSource(url);
    esRef.current = es;

    es.addEventListener("new_unit", (e: MessageEvent) => {
      const raw = JSON.parse(e.data);
      const notif: Notification = {
        id: raw._id ?? raw.id ?? String(Date.now()),
        unitCode: raw.unitCode,
        ownerPhone: raw.ownerPhone,
        submittedBy: raw.submittedBy,
        createdAt: raw.createdAt,
      };
      setNotifications((prev) => [notif, ...prev].slice(0, 20));
      setUnread((n) => n + 1);
    });

    es.onerror = () => {
      // auto-reconnect handled by browser, just log
      console.warn("SSE connection error — will retry");
    };

    return () => {
      es.close();
      esRef.current = null;
    };
  }, [enabled]);

  const markRead = () => setUnread(0);

  return { notifications, unread, markRead };
}
