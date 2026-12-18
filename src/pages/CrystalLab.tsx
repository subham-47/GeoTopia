import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function CrystalLab() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === 'GEOTOPIA_NAV' && typeof event.data.path === 'string') {
        navigate(event.data.path);
      } else if (event.data?.type === 'GEOTOPIA_CLASS_URL' && typeof event.data.hm === 'string') {
        const url = new URL(window.location.href);
        url.searchParams.set('class', event.data.hm);
        window.history.replaceState({}, '', url.toString());
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [navigate]);

  const params = new URLSearchParams(location.search);
  const initialClass = params.get('class');
  const iframeSrc = initialClass
    ? `/crystallography/index.html?v=5.9.11&class=${encodeURIComponent(initialClass)}`
    : '/crystallography/index.html?v=5.9.11';

  return (
    <div className="w-full h-[100dvh] bg-[#071A2B] overflow-hidden">
      <iframe
        src={iframeSrc}
        title="GeoTopia 3D Crystallography & Stereographic Projection Studio"
        className="w-full h-full border-0 block"
      />
    </div>
  );
}
