import { Accordion } from '@base-ui/react/accordion';
import { Icon } from '@ai-atlaas/pixel-foundry';
import { links, version } from './release';
import { Section, SectionHeading } from './Section';

const questions = [
  ['Is it only for games?', "No. It's a set of ordinary interface components with a pixel look. The quieter palettes, such as Ocean and Parchment, suit tools and writing apps."],
  ['Do I need Tailwind or shadcn/ui?', "No. If you already use shadcn/ui, its components pick up the colors. They won't get the pixel borders or hard shadows."],
  ['Can I edit the components?', "You install them as a package, so the files don't live in your project. You can change the design tokens, or use Base UI directly with our CSS classes. The source is on GitHub under the MIT license."],
  ['Is it accessible?', 'Keyboard, focus and ARIA behavior come from Base UI, and the main text colors are tested for contrast. There has been no formal WCAG audit. Your labels, content and custom colors are still yours to check.'],
  ['Does it work in other languages?', 'Yes, with your own labels. Layouts mirror for right-to-left pages, and you can add an open pixel font for Arabic, Persian, Japanese or Chinese titles. A few built-in words, such as "Cancel" in the alert dialog, are still in English.'],
  ['Is it ready for production?', `It's version ${version}, and control sizes have changed between releases. Pin your version and read the changelog before you update.`],
  ["What's missing?", "There's no data table, date picker or chart. If you need those today, pair it with another library."],
];

export function Faq() {
  return (
    <Section id="faq" className="faq">
      <SectionHeading tag="FAQ" title="Questions before you install">
        Something else? <a href={`${links.github}/issues`}>Ask on GitHub</a>.
      </SectionHeading>
      <Accordion.Root defaultValue={[questions[0][0]]} hiddenUntilFound>
        {questions.map(([question, answer]) => (
          <Accordion.Item key={question} value={question}>
            <Accordion.Header>
              <Accordion.Trigger className="px-accordion-trigger">{question}<Icon name="plus" /></Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Panel className="px-accordion-panel">{answer}</Accordion.Panel>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </Section>
  );
}
