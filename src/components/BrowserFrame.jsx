export default function BrowserFrame({ src, alt }) {
  return (
    <div className="browser">
      <div className="dots" aria-hidden="true"><i /><i /><i /></div>
      <img src={src} alt={alt} />
    </div>
  );
}
