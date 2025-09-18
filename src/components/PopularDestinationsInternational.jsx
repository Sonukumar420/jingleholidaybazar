import './Services.css';

export default function ServicesAndDestinations() {
    return (
        <>

            {/* POPULAR DESTINATIONS international (image collage w/ bottom overlay & hover zoom) */}
            <section className="section collage-wrap">
                <div className="container">
                    <h2 className="section-title">POPULAR DESTINATION INTERNATIONAL</h2>
                    <p className="section-sub">
                        Mother Earth along with mankind have co-created some of the most spectacular places on this planet.
                        From sprawling cities to spectacular national parks, it is hard to keep your bucket list stagnant. Keeping in mind
                        iconic attractions, culture, food and ease of travel, these are the best places in the world to visit!
                    </p>

                    <div className="collage">
                        <div className="left">
                            <a className="tile" href="Punjab-Tour-packages.php">
                                <img src="/images/DUBAI1.webp" alt="DUBAI" />
                                <span className="label">DUBAI</span>
                            </a>
                        </div>

                        <div className="right">
                            <a className="tile tall" href="tour.php">
                                <img src="/images/caption.webp" alt="SYDNEY" />
                                <span className="label">SYDNEY</span>
                            </a>

                            <a className="tile" href="Uttar-pradesh-Tour-packages.php">
                                <img src="/images/download (8).webp" alt="SINGAPORE" />
                                <span className="label">SINGAPORE</span>
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
