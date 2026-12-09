import './shadcn.css';

export const Card = ({ className = '', interactive = false, ...props }) => (
  <div
    data-slot="card"
    className={`ui-card ${interactive ? 'ui-card-interactive' : ''} ${className}`.trim()}
    {...props}
  />
);

export const CardHeader = ({ className = '', ...props }) => (
  <div data-slot="card-header" className={`ui-card-header ${className}`.trim()} {...props} />
);

export const CardTitle = ({ as: Component = 'h3', className = '', ...props }) => (
  <Component data-slot="card-title" className={`ui-card-title ${className}`.trim()} {...props} />
);

export const CardDescription = ({ className = '', ...props }) => (
  <p
    data-slot="card-description"
    className={`ui-card-description ${className}`.trim()}
    {...props}
  />
);

export const CardContent = ({ className = '', ...props }) => (
  <div data-slot="card-content" className={`ui-card-content ${className}`.trim()} {...props} />
);

export const CardFooter = ({ className = '', ...props }) => (
  <div data-slot="card-footer" className={`ui-card-footer ${className}`.trim()} {...props} />
);
