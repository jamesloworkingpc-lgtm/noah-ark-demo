export default function PageBanner({ kicker, title, photo, alt, children }) {
  return (
    <section className="studio-banner page-banner">
      <img className="studio-banner-photo" src={photo} alt={alt} />
      <div className="page-banner-copy">
        {kicker && <p className="studio-kicker">{kicker}</p>}
        <h1 className="studio-display">{title}</h1>
        {children}
      </div>
    </section>
  )
}
