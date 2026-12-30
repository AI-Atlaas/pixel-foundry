import { PixelBadge } from '@ai-atlaas/pixel-foundry';

export default function BadgeDemo() {
  return (
    <div className="demo-row">
      <PixelBadge>In progress</PixelBadge>
      <PixelBadge variant="success">Online</PixelBadge>
      <PixelBadge variant="warning">Rare item</PixelBadge>
    </div>
  );
}
