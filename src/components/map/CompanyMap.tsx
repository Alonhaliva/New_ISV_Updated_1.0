import React, { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { Company } from '@/types/company';

interface CompanyMapProps {
  companies: Company[];
  accessToken: string;
  onCompanySelect: (company: Company | null) => void;
  selectedCompany: Company | null;
}

const CompanyMap: React.FC<CompanyMapProps> = ({ 
  companies, 
  accessToken, 
  onCompanySelect,
  selectedCompany 
}) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const markersRef = useRef<mapboxgl.Marker[]>([]);

  useEffect(() => {
    if (!mapContainer.current || !accessToken) return;

    mapboxgl.accessToken = accessToken;
    
    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/dark-v11',
      zoom: 9,
      center: [-122.1, 37.4], // Silicon Valley center
      pitch: 30,
    });

    // Customize map colors on load
    map.current.on('style.load', () => {
      // Add custom fog/atmosphere with brand colors
      map.current?.setFog({
        color: 'hsl(222, 47%, 8%)', // navy-950
        'high-color': 'hsl(222, 47%, 15%)', // navy-900
        'horizon-blend': 0.1,
      });
    });

    map.current.addControl(
      new mapboxgl.NavigationControl({
        visualizePitch: true,
      }),
      'top-right'
    );

    // Add markers for each company
    companies.forEach((company) => {
      const el = document.createElement('div');
      el.className = 'company-marker';
      el.innerHTML = `
        <div style="width: 44px; height: 44px; border-radius: 50%; background: linear-gradient(135deg, hsl(45, 93%, 47%), hsl(38, 92%, 50%)); display: flex; align-items: center; justify-content: center; color: hsl(222, 47%, 11%); font-weight: 700; font-size: 14px; box-shadow: 0 4px 20px hsla(45, 93%, 47%, 0.4); cursor: pointer; transition: transform 0.2s, box-shadow 0.2s; border: 3px solid hsl(222, 47%, 20%);">
          ${company.logo}
        </div>
      `;
      
      el.addEventListener('mouseenter', () => {
        el.firstElementChild?.setAttribute('style', el.firstElementChild.getAttribute('style')?.replace('transform 0.2s', 'transform 0.2s') + ' transform: scale(1.15);');
      });
      el.addEventListener('mouseleave', () => {
        el.firstElementChild?.setAttribute('style', el.firstElementChild.getAttribute('style')?.replace(' transform: scale(1.15);', '') || '');
      });

      const marker = new mapboxgl.Marker(el)
        .setLngLat([company.coordinates.lng, company.coordinates.lat])
        .addTo(map.current!);

      el.addEventListener('click', () => {
        onCompanySelect(company);
        map.current?.flyTo({
          center: [company.coordinates.lng, company.coordinates.lat],
          zoom: 12,
          duration: 1000,
        });
      });

      markersRef.current.push(marker);
    });

    return () => {
      markersRef.current.forEach(marker => marker.remove());
      markersRef.current = [];
      map.current?.remove();
    };
  }, [accessToken, companies, onCompanySelect]);

  // Fly to selected company when changed externally
  useEffect(() => {
    if (selectedCompany && map.current) {
      map.current.flyTo({
        center: [selectedCompany.coordinates.lng, selectedCompany.coordinates.lat],
        zoom: 12,
        duration: 1000,
      });
    }
  }, [selectedCompany]);

  return (
    <div className="relative w-full h-full min-h-[500px]">
      <div ref={mapContainer} className="absolute inset-0 rounded-2xl" />
    </div>
  );
};

export default CompanyMap;
