import { useEffect, useState, type ReactNode } from "react";

export const ChartErrorBoundary = ({ children }: { children: ReactNode }) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const errorHandler = (error: ErrorEvent) => {
      console.error("Chart error:", error);
      setHasError(true);
    };

    window.addEventListener("error", errorHandler);
    return () => window.removeEventListener("error", errorHandler);
  }, []);

  if (hasError) {
    return (
      <div className="w-full h-full bg-gray-50 rounded flex items-center justify-center">
        <div className="text-gray-400">Chart failed to load</div>
      </div>
    );
  }

  return children;
};
