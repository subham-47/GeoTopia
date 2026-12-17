import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function CrystalLab() {
  const navigate = useNavigate();

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === 'GEOTOPIA_NAV' && typeof event.data.path === 'string') {
        navigate(event.data.path);
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [navigate]);

  return (
    <div className="w-full h-screen bg-[#071A2B] overflow-hidden">
      <iframe
        src="/crystallography/index.html?v=5.6"
        title="GeoTopia 3D Crystallography & Stereographic Projection Studio"
        className="w-full h-full border-0 block"
      />
    </div>
  );
}
