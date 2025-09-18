import './PopularHotels.css';

export default function PopularHotels(){
  return (
    <section className="section hotels">
      <div className="container">
        <h2 className="section-title">POPULAR HOTELS</h2>
        <p className="section-sub">At Jingle Holiday Bazar provide best hotel facilities — National and International</p>

        <div className="hotel-list">
          <div className="hotel-row">
            <div className="media">
              <img src="/images/Taj-Aravali-Resort-Spa.webp" alt="Taj Aravali" />
            </div>
            <div className="content">
              <h3>Taj Aravali Resort &amp; Spa</h3>
              <p>Prices for Taj Aravali Resort and Spa, one of the best hotels in India, starts at ₹ 12999+ per night.</p>
            </div>
            <div className="media">
              <img src="/images/5.webp" alt="Hideout Premiere" />
            </div>
            <div className="content right">
              <h3>Hideout Premiere</h3>
              <p>Elegantly designed resorts in Goa for beaches and bliss. From ₹ 4499+.</p>
            </div>
          </div>

          <div className="hotel-row reverse">
            <div className="media">
              <img src="/images/172808300.webp" alt="Mountain Face" />
            </div>
            <div className="content">
              <h3>Hotel Mountain face by Snow City Hotels</h3>
              <p>Set in Manali — restaurant, free private parking, lounge, and a garden. From ₹ 1,440+ per night.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
