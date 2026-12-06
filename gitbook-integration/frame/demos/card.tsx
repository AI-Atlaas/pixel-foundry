import { PixelButton, PixelCard, PixelMeter } from '@ai-atlaas/pixel-foundry';

export default function CardDemo() {
  return (
    <PixelCard className="demo-stack demo-wide">
      <strong>Storage</strong>
      <PixelMeter label="Used" value={41} max={100} unit="GB" />
      <PixelButton size="sm" variant="outline" style={{ justifySelf: 'start' }}>Manage files</PixelButton>
    </PixelCard>
  );
}
