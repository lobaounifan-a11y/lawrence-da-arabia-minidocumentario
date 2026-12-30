import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { Desert, Figure } from './components/Desert';
import { GeoFill, MapStage } from './components/Map';
import { C, F } from './theme';
import { GEO } from './lib/geo';
import { loadFonts } from './lib/fonts';
loadFonts();
const zone = (k: string) => ({ type: 'FeatureCollection', features: GEO.sykesPicot.features.filter((x: any) => x.properties.zone === k) });
export const Thumbnail: React.FC = () => (
  <AbsoluteFill style={{ background: '#000' }}>
    <Desert cam={120} sky="dusk" figure={false} particles={false} sunY={430} />
    <AbsoluteFill style={{ opacity: 0.72, mixBlendMode: 'hard-light' }}>
      <MapStage cam={{ lon: 41, lat: 33.6, scale: 3300, x: 1000, y: 520 }} style="antigo" borders={0.2}>
        <GeoFill id="tb" data={zone('blue')} fill={C.franca} opacity={0.7} />
        <GeoFill id="tr" data={zone('red')} fill={C.reinoUnido} opacity={0.7} />
        <GeoFill id="ta" data={zone('areaA')} fill="url(#hFR)" opacity={0.9} />
        <GeoFill id="tB" data={zone('areaB')} fill="url(#hGB)" opacity={0.9} />
        <GeoFill id="tm" data={zone('brown')} fill={C.internacional} opacity={0.8} />
      </MapStage>
    </AbsoluteFill>
    <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
      <path d="M 790 330 L 1050 1080" stroke="#fff" strokeWidth={10} strokeDasharray="34 20" opacity={0.85} />
      <path d="M 820 600 L 1500 480" stroke="#fff" strokeWidth={10} strokeDasharray="34 20" opacity={0.85} />
    </svg>
    <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0) 35%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.85) 100%)' }} />
    <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
      <g transform="translate(960 905)"><Figure fr={10} scale={2.3} color="#140a04" /></g>
    </svg>
    <div style={{ position: 'absolute', left: 905, top: 470, fontFamily: F.texto, fontSize: 18, color: '#f3e6c8', background: 'rgba(0,0,0,0.55)', padding: '3px 10px' }}>Lawrence — ilustração</div>
    <Img src={staticFile('img/lobao.png')} style={{ position: 'absolute', left: -10, bottom: 0, height: 700, filter: 'drop-shadow(0 0 24px rgba(18,169,194,0.8)) drop-shadow(0 10px 20px #000)' }} />
    <Img src={staticFile('img/rocha.png')} style={{ position: 'absolute', right: -10, bottom: 0, height: 730, filter: 'drop-shadow(0 0 24px rgba(217,165,32,0.8)) drop-shadow(0 10px 20px #000)' }} />
    <div style={{ position: 'absolute', left: 0, right: 0, top: 34, textAlign: 'center' }}>
      <div style={{ display: 'inline-block', fontFamily: F.letter, fontWeight: 700, fontSize: 132, lineHeight: 1.0, color: '#fff', letterSpacing: 2, textShadow: '0 8px 0 #000, 0 0 40px rgba(0,0,0,0.9)', WebkitTextStroke: '3px #000' }}>
        ELES <span style={{ color: C.ouroClaro }}>DIVIDIRAM</span><br />O ORIENTE MÉDIO!
      </div>
    </div>
    <div style={{ position: 'absolute', left: '50%', bottom: 40, transform: 'translateX(-50%)', background: C.vermelho, padding: '12px 34px', fontFamily: F.letter, fontSize: 46, color: '#fff', letterSpacing: 2, boxShadow: '0 10px 30px rgba(0,0,0,0.7)', whiteSpace: 'nowrap' }}>A história por trás de Lawrence da Arábia</div>
    <div style={{ position: 'absolute', left: '50%', bottom: 140, transform: 'translateX(-50%)', background: 'rgba(255,255,255,0.94)', padding: '10px 22px', borderRadius: 10 }}><Img src={staticFile('img/logo_maisgeo.png')} style={{ height: 62, display: 'block' }} /></div>
  </AbsoluteFill>
);
