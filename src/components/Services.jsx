import './Services.css';

export default function ServicesAndDestinations() {
  return (
    <>
      {/* OUR SERVICES */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">OUR SERVICES</h2>
          <p className="section-sub">
            At Jingle Holiday Bazar, we are committed to ensuring that you save on every trip and every holiday
            booking you make with us by bringing to you the best price deals; be it flights, tours or hotels. Our unique budget
          </p>

          <div className="grid services">
            <div className="svc-card">
              <div className="svc-icon">🏠</div>
              <h3>Jingle Holiday Bazar Homestays</h3>
              <p className="muted">Book Villas, Apartments and Resorts</p>
              <p>
                Great homestay experiences across India with benefits for both guests and hosts.
              </p>
              <a className="btn small" href="#">Read More</a>
            </div>

            <div className="svc-card">
              <div className="svc-icon">🛏️</div>
              <h3>Jingle Holiday Bazar Hotels</h3>
              <p className="muted">Book Hotels with Jingle Holiday Bazar</p>
              <p>
                From leisure to business—handpicked hotels in Indian cities for a comfortable stay.
              </p>
              <a className="btn small" href="#">Read More</a>
            </div>

            <div className="svc-card">
              <div className="svc-icon">✈️</div>
              <h3>Jingle Holiday Bazar Flights</h3>
              <p className="muted">Book Flights Online</p>
              <p>
                Seamless flight bookings for business or leisure with top support and prices.
              </p>
              <a className="btn small" href="#">Read More</a>
            </div>
          </div>
        </div>
      </section>

      {/* POPULAR DESTINATIONS (image collage w/ bottom overlay & hover zoom) */}
      <section className="section collage-wrap">
        <div className="container">
          <h2 className="section-title">POPULAR DESTINATION IN INDIA</h2>
          <p className="section-sub">
            India is a vibrant land of startling contrasts where both the traditional and modern worlds meet.
            The world's seventh largest nation by area and the second largest in terms of population, India boasts a rich
            heritage that's the result of centuries of different cultures and religions leaving their mark
          </p>

          <div className="collage">
            <div className="left">
              <a className="tile" href="Punjab-Tour-packages.php">
                <img src="/images/Jallianwala-Bagh_1000X650_220618.webp" alt="Amritsar" />
                <span className="label">Amritsar, Punjab</span>
              </a>
            </div>

            <div className="right">
              <a className="tile tall" href="tour.php">
                <img src="/images/Gangtok.webp" alt="Gangtok" />
                <span className="label">Gangtok, Sikkim</span>
              </a>

              <a className="tile" href="Uttar-pradesh-Tour-packages.php">
                <img src="/images/Taj-mahal.webp" alt="Agra" />
                <span className="label">Agra Uttar Pradesh</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
