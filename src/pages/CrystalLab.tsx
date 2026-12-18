import React, { useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function CrystalLab() {
  const navigate = useNavigate();
  const location = useLocation();
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const focusActiveRef = useRef(false);
  const ignoringPopRef = useRef(false);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === 'GEOTOPIA_NAV' && typeof event.data.path === 'string') {
        navigate(event.data.path);
      } else if (event.data?.type === 'GEOTOPIA_CLASS_URL' && typeof event.data.hm === 'string') {
        const url = new URL(window.location.href);
        url.searchParams.set('class', event.data.hm);
        window.history.replaceState(window.history.state, '', url.toString());
      } else if (event.data?.type === 'GEOTOPIA_FOCUS_STATE') {
        const active = !!event.data.active;
        if (active && !focusActiveRef.current) {
          focusActiveRef.current = true;
          window.history.pushState({ ...(window.history.state || {}), crystalFocus: true }, '', window.location.href);
        } else if (!active && focusActiveRef.current) {
          focusActiveRef.current = false;
          if (window.history.state?.crystalFocus) {
            ignoringPopRef.current = true;
            window.history.back();
          }
        }
      }
    };

    const handlePopState = () => {
      if (ignoringPopRef.current) {
        ignoringPopRef.current = false;
        return;
      }
      if (focusActiveRef.current) {
        focusActiveRef.current = false;
        iframeRef.current?.contentWindow?.postMessage({ type: 'GEOTOPIA_EXIT_FOCUS' }, '*');
      }
    };

    window.addEventListener('message', handleMessage);
    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('message', handleMessage);
      window.removeEventListener('popstate', handlePopState);
    };
  }, [navigate]);

  const params = new URLSearchParams(location.search);
  const initialClass = params.get('class');
  const iframeSrc = initialClass
    ? `/crystallography/index.html?v=5.9.13&class=${encodeURIComponent(initialClass)}`
    : '/crystallography/index.html?v=5.9.13';

  return (
    <div className="w-full h-[100dvh] bg-[#071A2B] overflow-hidden">
      <iframe
        ref={iframeRef}
        src={iframeSrc}
        title="GeoTopia 3D Crystallography & Stereographic Projection Studio"
        className="w-full h-full border-0 block"
      />
    </div>
  );
}
