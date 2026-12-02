import Image from 'next/image';
import { ownerPhotos } from './owner-photos';
import styles from './gallery.module.css';

export default function Gallery() {
  return <section className={styles.section} aria-labelledby="gallery-heading">
    <div className="wrap" data-reveal>
      <div className="section-heading">
        <div><p className="eyebrow">Our photos</p><h2 id="gallery-heading">Recovery gallery</h2></div>
        <p>Photos of our recovery truck, equipment and vehicle transport.</p>
      </div>
      <div className={styles.grid}>
        {Object.values(ownerPhotos).map((photo) =>
          <Image key={photo.src} {...photo} loading="lazy"
            sizes="(max-width: 540px) 100vw, (max-width: 1000px) 50vw, 25vw"/>
        )}
      </div>
    </div>
  </section>;
}
