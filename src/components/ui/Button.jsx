import React from 'react';
import './shadcn.css';

export const Button = ({
  variant = 'primary',
  size = 'md',
  className = '',
  asChild = false,
  children,
  ...props
}) => {
  const classes = `ui-button ui-button-${variant} ui-button-${size} ${className}`.trim();

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      ...props,
      'data-slot': 'button',
      className: `${classes} ${children.props.className || ''}`.trim(),
    });
  }

  return (
    <button data-slot="button" className={classes} {...props}>
      {children}
    </button>
  );
};

export default Button;
