export default function Meter({ used, limit }) {
  return <div className="meter" role="meter" aria-label="Free images used today" aria-valuemin={0} aria-valuemax={limit} aria-valuenow={Math.min(used, limit)}><i style={{ width: `${Math.min(100, (used / limit) * 100)}%` }} /></div>;
}
