import { useEffect, useState } from 'react';
import Button from './Button.jsx';

export default function CopyButton({ text, label }) {
  const [message, setMessage] = useState(null);

  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(null), 2000);
    return () => clearTimeout(timer);
  }, [message]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setMessage('Copied');
    } catch {
      setMessage('Select the address above');
    }
  }

  return <Button onClick={copy}>{message ?? label}</Button>;
}
