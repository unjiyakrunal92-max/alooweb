import { Accordion as AccordionPrimitive } from 'radix-ui';
import { MdExpandMore } from 'react-icons/md';
import './shadcn.css';

export const Accordion = ({ className = '', ...props }) => (
  <AccordionPrimitive.Root
    data-slot="accordion"
    className={`ui-accordion ${className}`.trim()}
    {...props}
  />
);

export const AccordionItem = ({ className = '', ...props }) => (
  <AccordionPrimitive.Item
    data-slot="accordion-item"
    className={`ui-accordion-item ${className}`.trim()}
    {...props}
  />
);

export const AccordionTrigger = ({ className = '', children, ...props }) => (
  <AccordionPrimitive.Header data-slot="accordion-header" className="ui-accordion-header">
    <AccordionPrimitive.Trigger
      data-slot="accordion-trigger"
      className={`ui-accordion-trigger ${className}`.trim()}
      {...props}
    >
      <span className="ui-accordion-trigger-label">{children}</span>
      <MdExpandMore className="ui-accordion-chevron" aria-hidden="true" />
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
);

export const AccordionContent = ({ className = '', children, ...props }) => (
  <AccordionPrimitive.Content
    data-slot="accordion-content"
    className={`ui-accordion-content ${className}`.trim()}
    {...props}
  >
    <div className="ui-accordion-content-inner">{children}</div>
  </AccordionPrimitive.Content>
);
