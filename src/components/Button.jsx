import Icon from './Icon.jsx';

export default function Button({ variant = 'primary', href, children }) {
  return <a className={`btn ${variant}`} href={href}>{children}<Icon name="arrow" /></a>;
}
