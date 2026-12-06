import { PixelCodeBlock } from '@ai-atlaas/pixel-foundry';

const app = `import { useState } from 'react';
import { PixelButton } from '@ai-atlaas/pixel-foundry';

// Counts the presses.
export function Counter() {
  const [count, setCount] = useState(0);
  return (
    <PixelButton onClick={() => setCount(count + 1)}>
      Pressed {count} times
    </PixelButton>
  );
}`;

export default function CodeBlockDemo() {
  return (
    <div className="demo-stack demo-wide">
      <PixelCodeBlock variant="command" label="Install command" code="npm install @ai-atlaas/pixel-foundry @base-ui/react" />
      <PixelCodeBlock label="App.tsx" code={app} />
    </div>
  );
}
