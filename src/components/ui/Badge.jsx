import './shadcn.css';

export const Badge = ({ variant = 'default', className = '', children, ...props }) => (
  <span data-slot="badge" className={`ui-badge ui-badge-${variant} ${className}`.trim()} {...props}>
    {children}
  </span>
);

export default Badge;
