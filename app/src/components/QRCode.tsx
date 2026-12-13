import { useEffect, useRef } from 'react';
import { profile } from '../data';

// A scannable contact card (vCard) drawn with qr-code-styling. Scanning it on
// a phone offers to save Preston's name, email and links as a contact.
const vcard = [
  'BEGIN:VCARD',
  'VERSION:3.0',
  `N:Leigh;Preston;;;`,
  `FN:${profile.name}`,
  `TITLE:${profile.role}`,
  `EMAIL:${profile.email}`,
  `URL:${profile.links.linkedin}`,
  `URL:${profile.links.github}`,
  'END:VCARD'
].join('\n');

interface Props {
  size?: number;
  dots?: string;
  corners?: string;
  background?: string;
  type?: 'rounded' | 'dots' | 'classy' | 'classy-rounded' | 'square' | 'extra-rounded';
  cornerType?: 'dot' | 'square' | 'extra-rounded';
  className?: string;
  label?: string;
}

export default function QRCode({
  size = 200,
  dots = '#111',
  corners,
  background = 'transparent',
  type = 'rounded',
  cornerType = 'extra-rounded',
  className,
  label = 'QR code: scan to save Preston’s contact card'
}: Props) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    import('qr-code-styling').then(({ default: QRCodeStyling }) => {
      if (cancelled || !box.current) return;
      const qr = new QRCodeStyling({
        width: size,
        height: size,
        type: 'svg',
        data: vcard,
        margin: 0,
        qrOptions: { errorCorrectionLevel: 'M' },
        dotsOptions: { color: dots, type },
        cornersSquareOptions: { color: corners || dots, type: cornerType },
        cornersDotOptions: { color: corners || dots, type: cornerType === 'square' ? 'square' : 'dot' },
        backgroundOptions: { color: background }
      });
      box.current.innerHTML = '';
      qr.append(box.current);
    });
    return () => {
      cancelled = true;
    };
  }, [size, dots, corners, background, type, cornerType]);

  return (
    <div ref={box} data-qr className={className} role="img" aria-label={label} style={{ width: size, height: size }} />
  );
}
