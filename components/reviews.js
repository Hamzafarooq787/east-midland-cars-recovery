import { ContactActions } from './actions';
import styles from './reviews.module.css';

// Add real reviews here as { name, area, text, rating }; rating is optional (1–5).
// Use only customer-provided details and their actual rating.
const reviews = [];

export default function Reviews() {
  return <section className={`wrap ${styles.section}`} aria-labelledby="reviews-heading" data-reveal>
    <div className={styles.panel}>
      <div className={styles.heading}>
        <div>
          <h2 id="reviews-heading">Customer reviews</h2>
          <p>{reviews.length ? 'Experiences shared by our customers.' : 'Customer reviews coming soon'}</p>
        </div>
        <ContactActions/>
      </div>
      {reviews.length > 0 && <div className={styles.grid}>
        {reviews.map((review, index) => <figure className={styles.card} key={index}>
          <blockquote><p>{review.text}</p></blockquote>
          <figcaption>
            <strong>{review.name}</strong>
            <span>{review.area}</span>
            {Number.isFinite(review.rating) && review.rating >= 1 && review.rating <= 5 &&
              <span className={styles.rating}>Rating {review.rating}/5</span>}
          </figcaption>
        </figure>)}
      </div>}
    </div>
  </section>;
}
