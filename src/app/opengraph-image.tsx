import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'TalaPH — Pinoy TV Drama & Teleserye Streaming';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: 'linear-gradient(135deg, #09090b 0%, #450a0a 55%, #78350f 100%)',
          color: '#ffffff',
        }}
      >
        <div
          style={{
            display: 'flex',
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: 4,
            color: '#fbbf24',
            textTransform: 'uppercase',
            marginBottom: 16,
          }}
        >
          Primetime • PST • Veo 3 Library
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: 88,
            fontWeight: 800,
            letterSpacing: -2,
          }}
        >
          Tala<span style={{ color: '#f59e0b' }}>PH</span>
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: 32,
            color: '#e4e4e7',
            marginTop: 20,
            maxWidth: 820,
          }}
        >
          Pinoy TV Drama discovery, Taglish subtitles, and 10–12s Veo 3.1 teleserye prompt packs.
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}