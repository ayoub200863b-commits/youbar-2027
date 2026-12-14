'use client';

import { useEffect, useRef, useState } from 'react';
import maplibregl, { Map, Marker, Popup } from 'maplibre-gl';

type Origin = { name: string; region: string; note: string; coords: number[]; variety: string; process: string };

export default function CoffeeAtlas({ origins }: { origins: Origin[] }) {
  const mapNode = useRef<HTMLDivElement>(null);
  const mapRef = useRef<Map | null>(null);
  const [selected, setSelected] = useState<Origin>(origins[0]);

  useEffect(() => {
    if (!mapNode.current || mapRef.current) return;
    const map = new maplibregl.Map({
      container: mapNode.current,
      style: 'https://tiles.openfreemap.org/styles/liberty',
      center: [15, 8],
      zoom: 1.45,
      minZoom: 1.1,
      maxZoom: 8,
      attributionControl: true
    });
    map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), 'top-left');
    mapRef.current = map;

    const markers: Marker[] = [];
    origins.forEach((origin) => {
      const el = document.createElement('button');
      el.className = 'map-marker';
      el.type = 'button';
      el.setAttribute('aria-label', `عرض ${origin.name}`);
      el.innerHTML = '<span></span>';
      el.addEventListener('click', () => {
        setSelected(origin);
        map.flyTo({ center: origin.coords as [number, number], zoom: 4.2, speed: 0.8 });
      });
      const popup = new Popup({ offset: 18, closeButton: false, className: 'yubar-popup' })
        .setHTML(`<strong>${origin.name}</strong><br/><span>${origin.region}</span>`);
      markers.push(new Marker({ element: el, anchor: 'center' }).setLngLat(origin.coords as [number, number]).setPopup(popup).addTo(map));
    });
    return () => {
      markers.forEach(marker => marker.remove());
      map.remove();
      mapRef.current = null;
    };
  }, [origins]);

  function focus(origin: Origin) {
    setSelected(origin);
    mapRef.current?.flyTo({ center: origin.coords as [number, number], zoom: 4.2, speed: 0.8 });
  }

  return <div className="atlas-shell">
    <div className="map-panel"><div ref={mapNode} className="real-map" /><div className="map-label"><span className="live-dot"/> خريطة العالم · مناطق منشأ القهوة</div></div>
    <aside className="atlas-info">
      <span className="eyebrow">COFFEE ORIGIN SELECTED</span>
      <div className="selected-country">{selected.name}</div>
      <p className="selected-region">{selected.region}</p>
      <p className="selected-note">{selected.note}</p>
      <div className="detail-line"><span>الأصناف الشائعة</span><b>{selected.variety}</b></div>
      <div className="detail-line"><span>المعالجة</span><b>{selected.process}</b></div>
      <div className="country-list">{origins.map(o => <button key={o.name} onClick={() => focus(o)} className={selected.name === o.name ? 'country active' : 'country'}>{o.name}<span>↗</span></button>)}</div>
    </aside>
  </div>;
}
