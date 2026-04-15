import { useLocation } from "wouter";
import { useMobileDetect } from "@/hooks/use-mobile-detect";
import { useEffect } from "react";

export function IndexRedirect() {
  const isMobile = useMobileDetect();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (isMobile) {
      setLocation("/mobile/login");
    } else {
      setLocation("/desktop/login");
    }
  }, [isMobile, setLocation]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#f0f4f8]">
      <div className="animate-pulse w-12 h-12 rounded-full bg-blue-500/20" />
    </div>
  );
}
