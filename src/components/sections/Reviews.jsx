import Icon from '../Icon';
import { reviews } from '../../data/site';

const initials = (name) => name.split(' ').map((p) => p[0]).join('').slice(0, 2);

export function Stars({ rating = 5 }) {
  return (
    <div className="stars" aria-label={`${rating} out of 5`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <span key={i} className={i < rating ? 'star star--filled' : 'star'}><Icon name="star" /></span>
      ))}
    </div>
  );
}

export default function Reviews({ limit }) {
  const visibleReviews = limit ? reviews.slice(0, limit) : reviews;

  return (
    <div className="reviews">
      {visibleReviews.map((r) => (
        <figure className="review reveal" key={r.name}>
          <div className="review__rating">
            <Stars rating={r.rating || 5} />
            <span>{(r.rating || 5).toFixed(1)}</span>
          </div>
          <blockquote>{r.text}</blockquote>
          <figcaption>
            <span className="avatar">{initials(r.name)}</span>
            <span><strong>{r.name}</strong><small>{r.meta}</small></span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
