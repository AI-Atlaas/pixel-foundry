import { useState } from 'react';
import { applyTheme } from '@ai-atlaas/pixel-foundry';
import { Faq } from './Faq';
import { Footer } from './Footer';
import { Header } from './Header';
import { Stage } from './Stage';
import { startTheme, type Theme } from './theme';
import { Workshop } from './Workshop';
import { Install, Worlds } from './Worlds';

export function App() {
  const [theme, setTheme] = useState(startTheme);
  const [hat, setHat] = useState('none');

  // The served HTML already has the opening theme, so this only runs on a change.
  function changeTheme(next: Theme) {
    setTheme(next);
    applyTheme(next);
  }

  return (
    <>
      <Header />
      <main id="main">
        <Stage theme={theme} hat={hat} onWorld={(preset) => changeTheme({ ...theme, preset })} />
        <Workshop hat={hat} onHat={setHat} />
        <Worlds theme={theme} hat={hat} onChange={changeTheme} />
        <Install theme={theme} />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
