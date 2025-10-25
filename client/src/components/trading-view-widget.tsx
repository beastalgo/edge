import { useEffect, useRef } from "react";

interface TradingViewWidgetProps {
  symbol: string;
}

declare global {
  interface Window {
    TradingView: any;
  }
}

export function TradingViewWidget({ symbol }: TradingViewWidgetProps) {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Load TradingView script if not already loaded
    if (!window.TradingView) {
      const script = document.createElement("script");
      script.src = "https://s3.tradingview.com/tv.js";
      script.async = true;
      script.onload = () => initWidget();
      document.head.appendChild(script);
    } else {
      initWidget();
    }

    function initWidget() {
      if (container.current && window.TradingView) {
        // Clear container
        container.current.innerHTML = "";
        
        new window.TradingView.widget({
          autosize: true,
          symbol: symbol,
          interval: "60",
          timezone: "Etc/UTC",
          theme: "dark",
          style: "1",
          locale: "en",
          toolbar_bg: "#0A0E1A",
          enable_publishing: false,
          hide_top_toolbar: false,
          hide_legend: false,
          save_image: false,
          container_id: container.current.id,
          backgroundColor: "#0A0E1A",
          gridColor: "#1F2937",
        });
      }
    }

    return () => {
      // Cleanup
      if (container.current) {
        container.current.innerHTML = "";
      }
    };
  }, [symbol]);

  return (
    <div 
      ref={container}
      id={`tradingview_${symbol}`}
      className="tradingview-widget-container"
      style={{ height: "100%", width: "100%" }}
    />
  );
}
