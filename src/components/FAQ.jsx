import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export default function FAQ({ items, title = 'Sik Sorulan Sorular' }) {
  return (
    <section className="py-12">
      <h2 className="text-2xl md:text-3xl font-bold text-white mb-8">{title}</h2>
      <Accordion type="single" collapsible className="space-y-3">
        {items.map((item, i) => (
          <AccordionItem key={i} value={`faq-${i}`} className="glass rounded-xl border-white/10 px-6 data-[state=open]:border-ab-accent/30">
            <AccordionTrigger className="text-white font-medium hover:text-ab-accent py-5 text-left">
              {item.q}
            </AccordionTrigger>
            <AccordionContent className="text-gray-400 pb-5">
              {item.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
