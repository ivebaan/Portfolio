export default function PhoneFrame({ src, alt, onMissing }) {
  return (
    <div className="phone">
      <img src={src} alt={alt} onError={onMissing} />
    </div>
  );
}
