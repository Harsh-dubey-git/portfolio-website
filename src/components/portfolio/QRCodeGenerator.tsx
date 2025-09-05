import { useEffect, useRef } from 'react';
import QRCode from 'qrcode';
import { Card, CardContent } from '@/components/ui/card';

interface QRCodeGeneratorProps {
  value: string;
  size?: number;
}

const QRCodeGenerator = ({ value, size = 120 }: QRCodeGeneratorProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (canvasRef.current) {
      QRCode.toCanvas(
        canvasRef.current,
        value,
        {
          width: size,
          margin: 2,
          color: {
            dark: '#1a1a2e',
            light: '#ffffff',
          },
        },
        (error) => {
          if (error) console.error('Error generating QR code:', error);
        }
      );
    }
  }, [value, size]);

  return (
    <Card className="glass-card w-fit">
      <CardContent className="p-4 text-center">
        <canvas ref={canvasRef} className="rounded-lg" />
        <p className="text-xs text-muted-foreground mt-2">
          Scan for contact info
        </p>
      </CardContent>
    </Card>
  );
};

export default QRCodeGenerator;