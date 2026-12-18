import fs from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';

export const runtime = 'nodejs';
export const alt =
  'Ibrahim Tanvir — MS (by Research) Student in CSE, University of Dhaka (CSEDU)';
export const size = {
  width: 2400,
  height: 1260,
};
export const contentType = 'image/png';

export default async function OpenGraphImage() {
  const root = process.cwd();
  const fontsDir = path.join(root, 'src', 'assets', 'fonts');

  const [
    imageBuffer,
    newsreaderMedium,
    newsreaderSemiBold,
    newsreaderItalic,
    interRegular,
    interMedium,
    jetbrainsMonoMedium,
  ] = await Promise.all([
    fs.readFile(path.join(root, 'public', 'images', 'ibrahim-tanvir.jpg')),
    fs.readFile(path.join(fontsDir, 'Newsreader-Medium.ttf')),
    fs.readFile(path.join(fontsDir, 'Newsreader-SemiBold.ttf')),
    fs.readFile(path.join(fontsDir, 'Newsreader-Italic.ttf')),
    fs.readFile(path.join(fontsDir, 'Inter-Regular.ttf')),
    fs.readFile(path.join(fontsDir, 'Inter-Medium.ttf')),
    fs.readFile(path.join(fontsDir, 'JetBrainsMono-Medium.ttf')),
  ]);

  const avatarSrc = `data:image/jpeg;base64,${imageBuffer.toString('base64')}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: '2400px',
          height: '1260px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#FAF9F6',
          padding: '64px 76px',
          fontFamily: 'Inter',
          color: '#18181B',
          position: 'relative',
        }}
      >
        {/* Top Architectural Dual-Tone Accent Rule */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '12px',
            display: 'flex',
          }}
        >
          <div style={{ flex: 3, backgroundColor: '#0F766E', display: 'flex' }} />
          <div style={{ flex: 1, backgroundColor: '#B45309', display: 'flex' }} />
        </div>

        {/* Main Elevated Editorial Sheet */}
        <div
          style={{
            display: 'flex',
            flex: 1,
            backgroundColor: '#FFFFFF',
            border: '2px solid #E5E7EB',
            borderRadius: '28px',
            padding: '68px 76px',
            justifyContent: 'space-between',
            alignItems: 'stretch',
            gap: '68px',
            boxShadow: '0 32px 80px -24px rgba(24, 24, 27, 0.08)',
          }}
        >
          {/* Left Editorial Column */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              flex: 1,
            }}
          >
            {/* Top Credential Badges */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  backgroundColor: 'rgba(15, 118, 110, 0.08)',
                  border: '2px solid rgba(15, 118, 110, 0.25)',
                  color: '#0F766E',
                  borderRadius: '9999px',
                  padding: '10px 26px',
                  fontSize: '26px',
                  fontFamily: 'JetBrains Mono',
                  fontWeight: 500,
                }}
              >
                University of Dhaka (CSEDU) · GNR Lab
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  backgroundColor: 'rgba(180, 83, 9, 0.09)',
                  border: '2px solid rgba(180, 83, 9, 0.28)',
                  color: '#B45309',
                  borderRadius: '9999px',
                  padding: '10px 26px',
                  fontSize: '26px',
                  fontFamily: 'JetBrains Mono',
                  fontWeight: 500,
                }}
              >
                Best Paper Award · IEEE STI 2024
              </div>
            </div>

            {/* Hero Wordmark & Thesis Focus */}
            <div style={{ display: 'flex', flexDirection: 'column', marginTop: '12px' }}>
              <div
                style={{
                  fontFamily: 'Newsreader',
                  fontSize: '146px',
                  fontWeight: 500,
                  lineHeight: 1.02,
                  letterSpacing: '-0.025em',
                  color: '#18181B',
                  display: 'flex',
                }}
              >
                Ibrahim Tanvir
              </div>

              <div
                style={{
                  marginTop: '24px',
                  fontFamily: 'Newsreader',
                  fontSize: '50px',
                  fontWeight: 400,
                  fontStyle: 'italic',
                  color: '#0F766E',
                  lineHeight: 1.24,
                  display: 'flex',
                }}
              >
                MS (by Research) Student in Computer Science & Engineering
              </div>

              <div
                style={{
                  marginTop: '28px',
                  fontFamily: 'Inter',
                  fontSize: '34px',
                  fontWeight: 400,
                  color: '#52525B',
                  lineHeight: 1.48,
                  display: 'flex',
                }}
              >
                Aerial Edge Computing · Multi-UAV Networks · Federated Learning (IoMT) · Multi-Agent RL · Differential Privacy
              </div>
            </div>

            {/* Bottom Swiss-Grid Metadata Footer */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '28px',
                borderTop: '2px solid #E5E7EB',
                paddingTop: '34px',
              }}
            >
              <div style={{ display: 'flex', gap: '16px', flexWrap: 'nowrap' }}>
                {[
                  'Vehicular Communications',
                  'IEEE COMPAS 2026',
                  'IEEE STI 2024',
                  'HASFL · IoMT',
                ].map((label) => (
                  <div
                    key={label}
                    style={{
                      display: 'flex',
                      backgroundColor: '#FAF9F6',
                      border: '2px solid #E5E7EB',
                      borderRadius: '12px',
                      padding: '11px 22px',
                      fontSize: '25px',
                      fontFamily: 'JetBrains Mono',
                      fontWeight: 500,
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
                  alignItems: 'center',
                  fontFamily: 'JetBrains Mono',
                  fontSize: '26px',
                  fontWeight: 500,
                  color: '#52525B',
                }}
              >
                <span>ibrahim-2023318326@cs.du.ac.bd</span>
                <span style={{ color: '#0F766E' }}>ibrahim-tanvir-portfolio-zeta.vercel.app</span>
              </div>
            </div>
          </div>

          {/* Right Column: Designer Academic Dossier Frame */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              width: '588px',
              flexShrink: 0,
              backgroundColor: '#FAF9F6',
              border: '2px solid #E5E7EB',
              borderRadius: '24px',
              padding: '28px',
            }}
          >
            {/* Dossier Header Strip */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                fontFamily: 'JetBrains Mono',
                fontSize: '22px',
                fontWeight: 500,
                color: '#52525B',
                letterSpacing: '0.06em',
                paddingBottom: '18px',
              }}
            >
              <span>ACADEMIC DOSSIER</span>
              <span style={{ color: '#0F766E' }}>DHAKA · BD</span>
            </div>

            {/* Matted Portrait */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#FFFFFF',
                border: '2px solid #E5E7EB',
                borderRadius: '16px',
                padding: '14px',
                boxShadow: '0 12px 30px -10px rgba(24, 24, 27, 0.08)',
              }}
            >
              <img
                src={avatarSrc}
                alt="Ibrahim Tanvir"
                width={504}
                height={651}
                style={{
                  width: '504px',
                  height: '651px',
                  objectFit: 'contain',
                  borderRadius: '10px',
                }}
              />
            </div>

            {/* Dossier Metrics Footer */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingTop: '20px',
                fontFamily: 'JetBrains Mono',
                fontSize: '22px',
                fontWeight: 500,
                color: '#18181B',
              }}
            >
              <span>M.S. 3.67 / 4.00</span>
              <span style={{ color: '#E5E7EB' }}>|</span>
              <span>B.SC. 3.83 / 4.00</span>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: 'Newsreader',
          data: newsreaderMedium,
          weight: 500,
          style: 'normal',
        },
        {
          name: 'Newsreader',
          data: newsreaderSemiBold,
          weight: 600,
          style: 'normal',
        },
        {
          name: 'Newsreader',
          data: newsreaderItalic,
          weight: 400,
          style: 'italic',
        },
        {
          name: 'Inter',
          data: interRegular,
          weight: 400,
          style: 'normal',
        },
        {
          name: 'Inter',
          data: interMedium,
          weight: 500,
          style: 'normal',
        },
        {
          name: 'JetBrains Mono',
          data: jetbrainsMonoMedium,
          weight: 500,
          style: 'normal',
        },
      ],
    }
  );
}
