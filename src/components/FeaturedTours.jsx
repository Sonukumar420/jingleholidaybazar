import './FeaturedTours.css';

export default function FeaturedTours() {
  return (
    <section className="section">
      <div className="container">
        <h2 className="section-title">FEATURED TOURS IN INDIA</h2>
        <p className="section-sub">
          India is a vibrant land of startling contrasts where both the traditional and modern worlds meet. The world's seventh
          largest tourist nation by area and the second largest in terms of population
        </p>

        <div className="ft-grid">
          {/* Row 1 */}
          <article className="ft-item big-left">
            <img src="/images/Leh03.webp" alt="Thiksey" />
            <div className="ft-body">
              <h3>Week At Thiksey Monastery</h3>
              <p>
                This 12-storey complex hosts over 500 monks and is one of the most beautiful Buddhist monasteries in Ladakh.
              </p>
              <a href="#" className="badge">WhatsApp Now More Details</a>
            </div>
          </article>

          <article className="ft-item side">
            <img src="/images/Solang-Valley.webp" alt="Solang" />
            <div className="ft-body">
              <h3>Week At Solang Valley, Manali</h3>
              <p>Mini valley at ~8400 ft. Perfect for snow activities and winter sports.</p>
              <a className="btn small" href="#">Contact</a>
            </div>
          </article>

          {/* Row 2 */}
          <article className="ft-item side">
            <img src="/images/india-goa-best-beaches-vagator-beach.webp" alt="Goa" />
            <div className="ft-body">
              <h3>Week At Beach in Goa</h3>
              <p>Enjoy Goa’s beaches, resorts, and nightlife for a relaxing getaway.</p>
              <a className="btn small" href="#">Contact</a>
            </div>
          </article>

          {/* <article className="ft-item big-right">
            <img src="/images/mountain-face.webp" alt="Mountain Face" />
            <div className="ft-body">
              <h3>Hotel Mountain face by Snow City Hotels</h3>
              <p>Accommodation with restaurant, private parking, shared lounge and a garden. From ₹1,440+ per night.</p>
            </div>
          </article> */}
        </div>
      </div>
    </section>
  );
}
