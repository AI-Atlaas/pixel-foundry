import { PixelLinkButton, Icon } from '@ai-atlaas/pixel-foundry';

const docs = 'https://docs.ai.atlaas.net/pixel-foundry';

// The demo runs in a frame, so its links open in a new tab.
export default function LinkButtonDemo() {
  return (
    <div className="demo-stack demo-center">
      <div className="demo-row">
        <PixelLinkButton href={docs} target="_blank" rel="noopener">Read the docs <Icon name="external" size={12} /></PixelLinkButton>
        <PixelLinkButton href={docs} target="_blank" rel="noopener" variant="secondary">Secondary</PixelLinkButton>
        <PixelLinkButton href={docs} target="_blank" rel="noopener" variant="outline">Outline</PixelLinkButton>
        <PixelLinkButton href={docs} target="_blank" rel="noopener" variant="ghost">Ghost</PixelLinkButton>
      </div>
      <div className="demo-row">
        <PixelLinkButton href={docs} target="_blank" rel="noopener" size="sm">Small</PixelLinkButton>
        <PixelLinkButton href={docs} target="_blank" rel="noopener">Medium</PixelLinkButton>
        <PixelLinkButton href={docs} target="_blank" rel="noopener" size="lg">Large</PixelLinkButton>
      </div>
    </div>
  );
}
