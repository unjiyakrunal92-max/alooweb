import './shadcn.css';

export const Input = ({ className = '', type = 'text', ...props }) => (
  <input
    type={type}
    data-slot="input"
    className={`ui-input ${className}`.trim()}
    {...props}
  />
);

export default Input;
