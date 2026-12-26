// Renders a link when given `href`, otherwise a button.
export default function Button({ variant = 'primary', href, children, ...props }) {
  const className = variant === 'secondary' ? 'btn alt' : 'btn';
  return href
    ? <a className={className} href={href} {...props}>{children}</a>
    : <button className={className} type="button" {...props}>{children}</button>;
}
