import React, { useEffect, useRef, memo } from "react";

function TradingViewWidget() {
  const container = useRef();
  const hasLoaded = useRef(false);

  useEffect(() => {
    if (hasLoaded.current) return;
    hasLoaded.current = true;

    const script = document.createElement(
      "script"
    );
    script.src =
      "https://s3.tradingview.com/external-embedding/embed-widget-single-quote.js";
    script.type = "text/javascript";
    script.async = true;
    script.text = JSON.stringify({
      symbol: "FX_IDC:USDARS",
      colorTheme: "light",
      isTransparent: false,
      locale: "es",
      width: 350,
    });

    container.current.appendChild(script);
  }, []);

  return (
    <div className="tradingview-widget-container" ref={container}>
      <div className="tradingview-widget-container__widget"></div>
      <div className="tradingview-widget-copyright">
        <a
          href="https://es.tradingview.com/symbols/USDARS/?exchange=FX_IDC"
          rel="noopener nofollow"
          target="_blank"
        >
        </a>
      </div>
    </div>
  );
}

export default memo(TradingViewWidget);
