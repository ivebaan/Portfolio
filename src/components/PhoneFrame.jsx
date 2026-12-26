export default function PhoneFrame({ src, alt }) {
  return (
    <div className="phone">
      <img src={src} alt={alt} loading="lazy" />
    </div>
  );
}
