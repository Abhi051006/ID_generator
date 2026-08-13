import './Hero.css';

export function Hero() {
  return (
    <section className="hero" aria-label="Hacker House Goa 2026">
      <div className="container hero__content">
        <div className="hero__title-wrapper">
          <h1 className="hero__title">
            HACKER HOUSE
          </h1>
          <div className="hero__title-hindi">गोवा</div>
        </div>
        
        <div className="hero__footer">
          <div className="hero__footer-left">
            GOA, INDIA <span className="dot">·</span> 28 - 31 OCT 2026
          </div>
          <div className="hero__footer-right">
            2:47 PM STUDIO
          </div>
        </div>
      </div>
      
      {/* Decorative beach elements below */}
      <div className="hero__illustration" aria-hidden="true">
        <svg viewBox="0 0 1440 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="hero__waves">
          <path d="M0 120C240 160 480 80 720 120C960 160 1200 80 1440 120V200H0V120Z" fill="url(#wave-grad-1)" opacity="0.15"/>
          <path d="M0 140C360 90 720 170 1080 120C1260 95 1380 135 1440 140V200H0V140Z" fill="url(#wave-grad-2)" opacity="0.25"/>
          <defs>
            <linearGradient id="wave-grad-1" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop stopColor="#2A465C" />
              <stop offset="0.5" stopColor="#316D92" />
              <stop offset="1" stopColor="#8D9EA5" />
            </linearGradient>
            <linearGradient id="wave-grad-2" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop stopColor="#316D92" />
              <stop offset="1" stopColor="#2A465C" />
            </linearGradient>
          </defs>
        </svg>
        <div className="sea-line" />
      </div>
    </section>
  );
}
