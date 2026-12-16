import { useEffect, useRef, useState } from "react";

export function VideoFeed({ src }: { src: string }) {
  const [attempt, setAttempt] = useState(0);
  const retry = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => {
    const reconnect = () => {
      clearTimeout(retry.current);
      setAttempt(value => value + 1);
    };
    window.addEventListener("drone:backend-connected", reconnect);
    return () => {
      clearTimeout(retry.current);
      window.removeEventListener("drone:backend-connected", reconnect);
    };
  }, []);
  return (
    <img
      src={`${src}${src.includes("?") ? "&" : "?"}_stream=${attempt}`}
      onError={() => {
        clearTimeout(retry.current);
        retry.current = setTimeout(() => setAttempt(value => value + 1), 1000);
      }}
      alt="Drone video feed"
      className="absolute inset-0 w-full h-full object-contain"
    />
  );
}
