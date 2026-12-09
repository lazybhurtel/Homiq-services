// Renders a real photograph from src/data/photos.js. Renders nothing when no photo
// has been supplied, so there are never placeholder or generated images on the site.
export default function Photo({ photo, className = '' }) {
  if (!photo?.src) return null;
  return (
    <figure className={`photo ${className}`}>
      <div className="photo-frame">
        <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" />
      </div>
      {photo.caption && <figcaption>{photo.caption}</figcaption>}
    </figure>
  );
}
