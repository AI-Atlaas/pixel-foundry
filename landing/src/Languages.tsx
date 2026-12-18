import { useEffect, useState, type CSSProperties } from 'react';
import { DirectionProvider } from '@base-ui/react/direction-provider';
import { Tabs } from '@base-ui/react/tabs';
import { Icon, PixelButton, PixelCard, PixelCheckbox, PixelCodeBlock, PixelSlider, PixelSwitch } from '@ai-atlaas/pixel-foundry';
import { links } from './release';
import { Section, SectionHeading } from './Section';

type Font = { family: string; from: string; load: () => Promise<unknown> };
type Language = {
  tag: string; name: string; rtl?: boolean;
  /** Fonts for titles and for other text, after the Geist fonts. They load when the language is shown. */
  pixel?: Font; body?: Font;
  title: string; text: string; sound: string; volume: string; save: string; start: string; cancel: string;
};

const handjet: Font = { family: 'Handjet Variable', from: '@fontsource-variable/handjet', load: () => import('@fontsource-variable/handjet/index.css') };
const rubik: Font = { family: 'Rubik Variable', from: '@fontsource-variable/rubik', load: () => import('@fontsource-variable/rubik/index.css') };

const languages: Language[] = [
  {
    tag: 'ar', name: 'العربية', rtl: true, pixel: handjet, body: rubik,
    title: 'إعدادات اللعبة', text: 'اضبط اللعبة كما تحب.', sound: 'الصوت', volume: 'مستوى الصوت', save: 'حفظ تلقائي', start: 'ابدأ اللعب', cancel: 'إلغاء',
  },
  {
    tag: 'fa', name: 'فارسی', rtl: true, pixel: handjet, body: rubik,
    title: 'تنظیمات بازی', text: 'بازی را به دلخواه خود تنظیم کنید.', sound: 'صدا', volume: 'بلندی صدا', save: 'ذخیره خودکار', start: 'شروع بازی', cancel: 'لغو',
  },
  {
    tag: 'ja', name: '日本語',
    pixel: { family: 'DotGothic16', from: '@fontsource/dotgothic16', load: () => import('@fontsource/dotgothic16/index.css') },
    title: 'ゲーム設定', text: '好みに合わせて調整できます。', sound: 'サウンド', volume: '音量', save: '自動で保存', start: 'ゲームを始める', cancel: 'キャンセル',
  },
  {
    tag: 'zh-Hans', name: '中文',
    pixel: { family: 'Fusion Pixel 12px Proportional SC', from: '@fontsource/fusion-pixel-12px-proportional-sc', load: () => import('@fontsource/fusion-pixel-12px-proportional-sc/index.css') },
    title: '游戏设置', text: '按你的喜好调整游戏。', sound: '声音', volume: '音量', save: '自动保存', start: '开始游戏', cancel: '取消',
  },
  {
    tag: 'en', name: 'English',
    title: 'Game settings', text: 'Set up the game the way you like it.', sound: 'Sound', volume: 'Volume', save: 'Save automatically', start: 'Start game', cancel: 'Cancel',
  },
];

const family = (first: string, font: Font | undefined, last: string) => `"${first}", ${font ? `"${font.family}", ` : ''}${last}`;
const pixelFont = ({ pixel }: Language) => family('Geist Pixel', pixel, 'monospace');
const bodyFont = ({ body }: Language) => family('Geist Sans', body, 'system-ui, sans-serif');

function cssFor(language: Language) {
  const body = language.body ? `\n  --font-body: ${bodyFont(language)};` : '';
  return `:root:lang(${language.tag}) {\n  --font-pixel: ${pixelFont(language)};${body}\n}`;
}

function codeFor({ rtl, pixel, body, sound }: Language) {
  const label = `<PixelSwitch label="${sound}" defaultChecked />`;
  return [
    pixel && `import '${pixel.from}';`,
    body && `import '${body.from}';`,
    rtl && "import { DirectionProvider } from '@base-ui/react/direction-provider';",
    "import { PixelSwitch } from '@ai-atlaas/pixel-foundry';",
    '',
    'export function App() {',
    ...(rtl
      ? ['  return (', '    <DirectionProvider direction="rtl">', `      ${label}`, '    </DirectionProvider>', '  );']
      : [`  return ${label};`]),
    '}',
  ].filter((line) => line !== false && line !== undefined).join('\n');
}

export function Languages() {
  const [active, setActive] = useState(languages[0].tag);

  // Each language's fonts load when its example is shown, so the page doesn't start with all of them.
  useEffect(() => {
    const language = languages.find(({ tag }) => tag === active);
    void language?.pixel?.load();
    void language?.body?.load();
  }, [active]);

  return (
    <Section id="languages">
      <SectionHeading tag="Languages" title="Speaks more than English">
        Write the labels in your language. The layout mirrors for right-to-left pages, and open pixel fonts cover the titles.
      </SectionHeading>
      <Tabs.Root value={active} onValueChange={setActive} className="language-tabs">
        <Tabs.List className="px-tab-list" aria-label="Language">
          {languages.map((language) => <Tabs.Tab key={language.tag} className="px-tab" value={language.tag} lang={language.tag} style={{ '--font-body': bodyFont(language) } as CSSProperties}>{language.name}</Tabs.Tab>)}
        </Tabs.List>
        {languages.map((language) => (
          <Tabs.Panel key={language.tag} value={language.tag} tabIndex={-1} className="language">
            <Example language={language} />
            <div className="language-code" style={{ '--font-mono': family('Geist Mono', language.body, 'monospace') } as CSSProperties}>
              <PixelCodeBlock label="index.html" code={`<html lang="${language.tag}"${language.rtl ? ' dir="rtl"' : ''}>`} />
              {language.pixel && <PixelCodeBlock label="styles.css" code={cssFor(language)} />}
              <PixelCodeBlock label="App.tsx" code={codeFor(language)} />
            </div>
          </Tabs.Panel>
        ))}
      </Tabs.Root>
      <p className="note">
        A few built-in words, such as "Cancel" in the alert dialog, are still in English. <a href={links.languages}>Read the languages guide</a>
      </p>
    </Section>
  );
}

function Example({ language }: { language: Language }) {
  const [volume, setVolume] = useState(60);
  const direction = language.rtl ? 'rtl' : 'ltr';
  return (
    <DirectionProvider direction={direction}>
      <PixelCard className="language-demo" lang={language.tag} dir={direction} style={{ '--font-pixel': pixelFont(language), '--font-body': bodyFont(language) } as CSSProperties}>
        <h3>{language.title}</h3>
        <p>{language.text}</p>
        <PixelSwitch label={language.sound} defaultChecked />
        <PixelSlider label={language.volume} value={volume} onChange={setVolume} />
        <PixelCheckbox defaultChecked>{language.save}</PixelCheckbox>
        <div className="row">
          <PixelButton>{language.start} <Icon name="arrow" /></PixelButton>
          <PixelButton variant="outline">{language.cancel}</PixelButton>
        </div>
      </PixelCard>
    </DirectionProvider>
  );
}
