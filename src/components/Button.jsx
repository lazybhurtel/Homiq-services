import { Link } from 'react-router-dom';

// Renders a router Link, an anchor, or a button depending on props.
export default function Button({ to, href, variant = 'primary', children, className = '', ...rest }) {
  const cls = `btn btn-${variant} ${className}`;
  if (to) return <Link to={to} className={cls} {...rest}>{children}</Link>;
  if (href) return <a href={href} className={cls} {...rest}>{children}</a>;
  return <button className={cls} {...rest}>{children}</button>;
}
