// The Pranasanti triquetra (traced from the original site icon, shape unchanged) + wordmark.
// The mark is drawn with a CSS mask so one file follows the header colour.
export default function Logo({ className = '' }) {
  return (
    <span className={`logo ${className}`}>
      <span className="logo__mark" aria-hidden="true" />
      <span className="logo__word">Pranasanti</span>
    </span>
  );
}
