import { PixelInput } from '@ai-atlaas/pixel-foundry';

export default function InputDemo() {
  return (
    <div className="demo-stack">
      <PixelInput label="Player name" placeholder="e.g. pixel_pioneer" />
      <PixelInput label="With an error" defaultValue="??" aria-invalid="true" />
      <PixelInput label="Disabled" defaultValue="Locked" disabled />
    </div>
  );
}
