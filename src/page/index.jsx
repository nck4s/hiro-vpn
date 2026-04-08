import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import DesktopPage from "./DesktopPage";
import MobilePage from "./MobilePage";
import "./desktop.css";
import "./mobile.css";
import "./index.css";
import "./wheel.css";

const DESKTOP_WIDTH = 1920;
const MOBILE_WIDTH = 375;
const MOBILE_BREAKPOINT = 768;

function useViewportWidth() {
  const [width, setWidth] = useState(() => window.innerWidth);

  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return width;
}

function ScaledStage({ className, baseWidth, minScale = 0.45, children }) {
  const viewportWidth = useViewportWidth();
  const contentRef = useRef(null);
  const [scaledHeight, setScaledHeight] = useState(0);

  const scale = useMemo(() => {
    const rawScale = viewportWidth / baseWidth;
    return Math.min(1, Math.max(minScale, rawScale));
  }, [viewportWidth, baseWidth, minScale]);

  useLayoutEffect(() => {
    const updateHeight = () => {
      if (!contentRef.current) return;
      setScaledHeight(contentRef.current.offsetHeight * scale);
    };

    updateHeight();

    const observer = new ResizeObserver(updateHeight);
    if (contentRef.current) observer.observe(contentRef.current);
    window.addEventListener("resize", updateHeight);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateHeight);
    };
  }, [scale]);

  return (
    <div className={className} style={{ minHeight: scaledHeight || undefined }}>
      <div
        ref={contentRef}
        className="scaled-stage__content"
        style={{ width: baseWidth, transform: `scale(${scale})` }}
      >
        {children}
      </div>
    </div>
  );
}

export default function Main() {
  const viewportWidth = useViewportWidth();
  const isMobile = viewportWidth < MOBILE_BREAKPOINT;

  if (isMobile) {
    return (
      <ScaledStage className="responsive-stage responsive-stage--mobile" baseWidth={MOBILE_WIDTH} minScale={0.85}>
        <div className="mobile-page">
          <MobilePage />
        </div>
      </ScaledStage>
    );
  }

  return (
    <ScaledStage className="responsive-stage responsive-stage--desktop" baseWidth={DESKTOP_WIDTH} minScale={0.52}>
      <div className="desktop-page">
        <DesktopPage />
      </div>
    </ScaledStage>
  );
}
