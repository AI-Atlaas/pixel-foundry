import { Accordion } from '@base-ui/react/accordion';
import { Icon } from '@ai-atlaas/pixel-foundry';
import { useText } from './locale';
import { links, version } from './release';
import { Section, SectionHeading } from './Section';

export function Faq() {
  const { faq: t } = useText();
  const questions = t.questions(version);
  return (
    <Section id="faq" className="faq">
      <SectionHeading tag={t.tag} title={t.title}>
        {t.more(`${links.github}/issues`)}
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
