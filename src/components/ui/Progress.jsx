import { Progress as ProgressPrimitive } from 'radix-ui';
import './shadcn.css';

export const Progress = ({ value = 0, max = 100, className = '', indicatorClassName = '', ...props }) => {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));

  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      value={value}
      max={max}
      className={`ui-progress ${className}`.trim()}
      {...props}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className={`ui-progress-indicator ${indicatorClassName}`.trim()}
        style={{ transform: `translateX(-${100 - pct}%)` }}
      />
    </ProgressPrimitive.Root>
  );
};

export default Progress;
