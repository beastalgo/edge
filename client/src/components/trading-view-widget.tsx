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
          allow_symbol_change: true,
          container_id: container.current.id,
          
          // Enable all features like real TradingView
          hide_top_toolbar: false,
          hide_legend: false,
          hide_side_toolbar: false,
          
          // Drawing tools
          drawings_access: { type: 'black', tools: [{ name: "Regression Trend" }] },
          
          // Studies/Indicators
          studies_access: {
            type: "black",
            tools: [{ name: "Volume" }]
          },
          
          // Enable features
          enabled_features: [
            "study_templates",
            "use_localstorage_for_settings",
            "save_chart_properties_to_local_storage",
            "header_widget",
            "header_symbol_search",
            "header_resolutions",
            "header_chart_type",
            "header_settings",
            "header_indicators",
            "header_compare",
            "header_undo_redo",
            "header_screenshot",
            "header_fullscreen_button",
            "left_toolbar",
            "control_bar",
            "timeframes_toolbar",
            "volume_force_overlay",
            "create_volume_indicator_by_default"
          ],
          
          // Styling
          backgroundColor: "#0A0E1A",
          gridColor: "#1F2937",
          
          // Additional settings for professional look
          loading_screen: { backgroundColor: "#0A0E1A" },
          overrides: {
            "mainSeriesProperties.candleStyle.upColor": "#10B981",
            "mainSeriesProperties.candleStyle.downColor": "#EF4444",
            "mainSeriesProperties.candleStyle.drawWick": true,
            "mainSeriesProperties.candleStyle.drawBorder": true,
            "mainSeriesProperties.candleStyle.borderUpColor": "#10B981",
            "mainSeriesProperties.candleStyle.borderDownColor": "#EF4444",
            "mainSeriesProperties.candleStyle.wickUpColor": "#10B981",
            "mainSeriesProperties.candleStyle.wickDownColor": "#EF4444",
            "paneProperties.background": "#0A0E1A",
            "paneProperties.backgroundType": "solid",
          }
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
