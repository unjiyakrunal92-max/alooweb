import { Tabs as TabsPrimitive } from 'radix-ui';
import './shadcn.css';

export const Tabs = ({ className = '', ...props }) => (
  <TabsPrimitive.Root
    data-slot="tabs"
    className={`ui-tabs ${className}`.trim()}
    {...props}
  />
);

export const TabsList = ({ className = '', ...props }) => (
  <TabsPrimitive.List
    data-slot="tabs-list"
    className={`ui-tabs-list ${className}`.trim()}
    {...props}
  />
);

export const TabsTrigger = ({ className = '', ...props }) => (
  <TabsPrimitive.Trigger
    data-slot="tabs-trigger"
    className={`ui-tabs-trigger ${className}`.trim()}
    {...props}
  />
);

export const TabsContent = ({ className = '', ...props }) => (
  <TabsPrimitive.Content
    data-slot="tabs-content"
    className={`ui-tabs-content ${className}`.trim()}
    {...props}
  />
);
