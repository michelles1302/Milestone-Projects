import { useState } from 'react';
import { Link } from 'react-router-dom';

export const money = (value) => `$${value.toFixed(2)}`;

export function ProductImage({ src, alt }) {
  const [failed, setFailed] = useState(null);
  return (
    <div className="tile">
      {failed === src ? <span>Image unavailable</span> : <img src={src} alt={alt} onError={() => setFailed(src)} />}
    </div>
  );
}

export function Status({ loading, error, retry }) {
  if (loading) return <div className="grid" role="status" aria-label="Loading">{[1, 2, 3, 4].map((n) => <div key={n} className="tile skeleton" />)}</div>;
  if (error) return <div className="notice" role="alert"><p>We couldn’t load this. {error.message}</p><button className="button" onClick={retry}>Try again</button></div>;
  return null;
}

export function EmptyState({ title, text, to = '/shop', label = 'Continue shopping' }) {
  return <section className="notice"><h2>{title}</h2><p>{text}</p><Link className="button" to={to}>{label}</Link></section>;
}

export function QuantitySelector({ quantity, onDecrease, onIncrease }) {
  return (
    <div className="quantity">
      <button onClick={onDecrease} disabled={quantity <= 1} aria-label="Decrease quantity">−</button>
      <span aria-live="polite">{quantity}</span>
      <button onClick={onIncrease} aria-label="Increase quantity">+</button>
    </div>
  );
}
