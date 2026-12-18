import fs from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';

export const runtime = 'nodejs';
export const alt =
  'Ibrahim Tanvir — MS (by Research) Student in CSE, University of Dhaka (CSEDU)';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function OpenGraphImage() {
  const imagePath = path.join(process.cwd(), 'public', 'images', 'ibrahim-tanvir.jpg');
  const imageBuffer = await fs.readFile(imagePath);
  const avatarSrc = `data:image/jpeg;base64,${imageBuffer.toString('base64')}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: '1200px',
          height: '630px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#FAF9F6',
          padding: '36px 44px',
          fontFamily: 'Georgia, serif',
          color: '#18181B',
          position: 'relative',
        }}
      >
        {/* Top Accent Rule */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '6px',
            backgroundColor: '#0F766E',
            display: 'flex',
          }}
        />

        {/* Main Card Container */}
        <div
          style={{
            display: 'flex',
            flex: 1,
            backgroundColor: '#FFFFFF',
            border: '1px solid #E5E7EB',
            borderRadius: '14px',
            padding: '38px 42px',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '36px',
          }}
        >
          {/* Left Editorial Column */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              flex: 1,
              height: '100%',
            }}
          >
            {/* Badges */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  backgroundColor: 'rgba(15, 118, 110, 0.08)',
                  border: '1px solid rgba(15, 118, 110, 0.25)',
                  color: '#0F766E',
                  borderRadius: '9999px',
                  padding: '6px 14px',
                  fontSize: '15px',
                  fontFamily: 'monospace',
                  fontWeight: 600,
                }}
              >
                University of Dhaka (CSEDU) · GNR Lab
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  backgroundColor: 'rgba(180, 83, 9, 0.09)',
                  border: '1px solid rgba(180, 83, 9, 0.28)',
                  color: '#B45309',
                  borderRadius: '9999px',
                  padding: '6px 14px',
                  fontSize: '15px',
                  fontFamily: 'monospace',
                  fontWeight: 600,
                }}
              >
                Best Paper Award · IEEE STI 2024
              </div>
            </div>

            {/* Name & Headline */}
            <div style={{ display: 'flex', flexDirection: 'column', marginTop: '14px' }}>
              <div
                style={{
                  fontSize: '64px',
                  fontWeight: 600,
                  lineHeight: 1.05,
                  letterSpacing: '-0.02em',
                  color: '#18181B',
                  display: 'flex',
                }}
              >
                Ibrahim Tanvir
              </div>
              <div
                style={{
                  marginTop: '12px',
                  fontSize: '26px',
                  fontStyle: 'italic',
                  color: '#0F766E',
                  lineHeight: 1.3,
                  display: 'flex',
                }}
              >
                MS (by Research) Student in Computer Science & Engineering
              </div>
              <div
                style={{
                  marginTop: '14px',
                  fontSize: '18px',
                  fontFamily: 'sans-serif',
                  color: '#52525B',
                  lineHeight: 1.45,
                  display: 'flex',
                }}
              >
                Aerial Edge Computing · Multi-UAV Networks · Federated Learning (IoMT) · Multi-Agent RL · Differential Privacy
              </div>
            </div>

            {/* Bottom Pills & Contact Strip */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                borderTop: '1px solid #E5E7EB',
                paddingTop: '18px',
              }}
            >
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'nowrap' }}>
                {[
                  'Vehicular Communications',
                  'IEEE COMPAS 2026',
                  'IEEE STI 2024',
                  'CV & Portfolio',
                ].map((label) => (
                  <div
                    key={label}
                    style={{
                      display: 'flex',
                      backgroundColor: '#FAF9F6',
                      border: '1px solid #E5E7EB',
                      borderRadius: '6px',
                      padding: '6px 11px',
                      fontSize: '14px',
                      fontFamily: 'monospace',
                      color: '#18181B',
                    }}
                  >
                    {label}
                  </div>
                ))}
              </div>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontFamily: 'monospace',
                  fontSize: '15px',
                  color: '#52525B',
                }}
              >
                <span>ibrahim-2023318326@cs.du.ac.bd</span>
                <span style={{ color: '#0F766E' }}>ibrahim-tanvir-portfolio-zeta.vercel.app</span>
              </div>
            </div>
          </div>

          {/* Right Portrait Column (Uncropped 793:1024 inside crisp mat) */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              width: '300px',
              flexShrink: 0,
              backgroundColor: '#FAF9F6',
              border: '1px solid #E5E7EB',
              borderRadius: '12px',
              padding: '14px',
            }}
          >
            <img
              src={avatarSrc}
              alt="Ibrahim Tanvir"
              width={272}
              height={351}
              style={{
                width: '272px',
                height: '351px',
                objectFit: 'contain',
                borderRadius: '8px',
                backgroundColor: '#FFFFFF',
                border: '1px solid #E5E7EB',
              }}
            />
            <div
              style={{
                marginTop: '12px',
                fontFamily: 'monospace',
                fontSize: '13px',
                color: '#52525B',
                letterSpacing: '0.06em',
                display: 'flex',
              }}
            >
              CS RESEARCHER · DHAKA
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
