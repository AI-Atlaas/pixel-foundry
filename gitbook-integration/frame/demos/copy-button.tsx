import { PixelCopyButton } from '@ai-atlaas/pixel-foundry';

export default function CopyButtonDemo() {
  return (
    <div className="demo-row">
      <PixelCopyButton text="npm install @ai-atlaas/pixel-foundry">Copy install command</PixelCopyButton>
      <PixelCopyButton text="#2cd47d" variant="outline" size="sm">Copy colour</PixelCopyButton>
    </div>
  );
}
