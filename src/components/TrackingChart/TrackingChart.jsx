import React, { useEffect, useRef, memo } from "react";

function TrackingChart() {
  const container = useRef();
  const hasLoaded = useRef(false);

  useEffect(() => {
    if (hasLoaded.current) return;
    hasLoaded.current = true;

    const script = document.createElement("script");
    script.src =
      "https://s3.tradingview.com/external-embedding/embed-widget-market-quotes.js";
    script.type = "text/javascript";
    script.async = true;
    script.text = JSON.stringify({
      colorTheme: "light",
      locale: "es",
      largeChartUrl: "",
      isTransparent: false,
      showSymbolLogo: true,
      backgroundColor: "#ffffff",
      support_host: "https://www.tradingview.com",
      width: "100%",
      height: 300,
      symbolsGroups: [
        {
          name: "Indices",
          symbols: [
            { name: "FOREXCOM:SPXUSD", displayName: "S&P 500 Index" },
            { name: "FX_IDC:USDARS", displayName: "USD" },
            { name: "NASDAQ:MELI", displayName: "Mercadolibre" },
            { name: "NASDAQ:GGAL", displayName: "Galicia" },
            { name: "NYSE:GLOB", displayName: "Globant" },
          ],
        },
      ],
    });

    container.current.appendChild(script);
  }, []);

  return (
    <div className="tradingview-widget-container" ref={container}>
      <div className="tradingview-widget-container__widget"></div>
      <div className="tradingview-widget-copyright">
      </div>
    </div>
  );
}

export default memo(TrackingChart);
