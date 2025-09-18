import { useEffect, useState } from 'react';
import './Header.css';

export default function Header(){
  const [open, setOpen] = useState(false);                 // mobile drawer
  const [activeDrop, setActiveDrop] = useState(null);      // desktop hover dropdowns
  const [mOpen, setMOpen] = useState({                     // mobile accordions
    domestic:false, international:false, place:false, packages:false,
  });

  useEffect(() => {
    const onScroll = () => {
      const el = document.querySelector('.site-header');
      if(!el) return;
      if(window.scrollY > 10){ el.classList.add('is-scrolled'); }
      else { el.classList.remove('is-scrolled'); }
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  },[]);

  const toggleMobileSection = (key) =>
    setMOpen(prev => ({...prev, [key]: !prev[key]}));

  const closeMobile = () => setOpen(false);

  const NavItem = ({label, href}) => (
    <li className="nav-item">
      <a href={href}>{label}</a>
    </li>
  );

  const Dropdown = ({label, items, id}) => (
    <li
      className={`nav-item dropdown ${activeDrop===id?'open':''}`}
      onMouseEnter={() => setActiveDrop(id)}
      onMouseLeave={() => setActiveDrop(null)}
    >
      <button className="drop-btn" onClick={() => setActiveDrop(activeDrop===id?null:id)}>
        {label}<span className="chev" aria-hidden>▾</span>
      </button>
      <div className="dropdown-panel">
        {items.map((it,i)=>(
          <a key={i} className="dropdown-link" href={it.href}>{it.label}</a>
        ))}
      </div>
    </li>
  );

  return (
    <header className="site-header">
      <div className="header-inner">
        {/* Left: Logo */}
        <a className="brand" href="/">
          <img src="/mainlogo.gif" alt="Jingle Holiday Bazar" />
        </a>

        {/* Center: desktop nav */}
        <nav className="center-nav" aria-label="Primary">
          <ul className="nav-list">
            <NavItem label="Home" href="/" />
            <NavItem label="About Us" href="/about.php" />

            <Dropdown
              id="domestic"
              label="Domestic"
              items={[
                {label:'NORTH',href:'/north.php'},
                {label:'WEST',href:'/west.php'},
                {label:'EAST',href:'/east.php'},
                {label:'SOUTH',href:'/south.php'},
              ]}
            />

            <Dropdown
              id="international"
              label="International"
              items={[
                {label:'Thailand',href:'/Thailand-Tour-Packages.php'},
                {label:'Belgium',href:'/Belgium-Tour-Packages.php'},
                {label:'Canada',href:'/Canada-Tour-Packages.php'},
                {label:'Dubai',href:'/Dubai-Tour-Packages.php'},
                {label:'Singapore',href:'/Singapore-Tour-Packages.php'},
                {label:'Germany',href:'/Germany-Tour-Packages.php'},
                {label:'Maldives',href:'/Maldives-Tour-Packages.php'},
                {label:'Iceland',href:'/Iceland-Tour-Packages.php'},
                {label:'Malaysia',href:'/Malaysia-Tour-Packages.php'},
                {label:'Switzerland',href:'/Switzerland-Tour-Packages.php'},
                {label:'Nepal',href:'/Nepal-Tour-Packages.php'},
                {label:'View More Place',href:'/international-package-service.php'},
              ]}
            />

            <Dropdown
              id="place"
              label="Place"
              items={[
                {label:'Destinations',href:'/destinations.php'},
                {label:'Hotels',href:'/hotel.php'},
                {label:'Gallery',href:'/gallery.php'},
              ]}
            />

            <Dropdown
              id="packages"
              label="Packages"
              items={[
                {label:'Domestic Packages',href:'/domestic-package-service.php'},
                {label:'International Packages',href:'/international-package-service.php'},
              ]}
            />

            <NavItem label="Contact Us" href="/contact.php" />
          </ul>
        </nav>

        {/* Right: phone + pay (desktop) */}
        <div className="right-rail">
          <a className="phone" href="tel:+918506922777">+91-8506922777</a>
          <a className="pay" href="/payment_form.html">PAY NOW</a>
        </div>

        {/* Hamburger (stays on the RIGHT in mobile) */}
        <button
          className={`hamburger ${open?'is-active':''}`}
          onClick={()=>setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span/><span/><span/>
        </button>
      </div>

      {/* Mobile drawer with accordions (collapsed by default) */}
      <div className={`mobile-drawer ${open?'open':''}`}>
        <ul className="m-list">
          <li><a href="/" onClick={closeMobile}>Home</a></li>
          <li><a href="/about.php" onClick={closeMobile}>About Us</a></li>

          <li className="m-accordion">
            <button
              className={`m-acc-btn ${mOpen.domestic?'open':''}`}
              onClick={()=>toggleMobileSection('domestic')}
            >
              Domestic <span className="chev">▾</span>
            </button>
            <ul className={`m-sublist ${mOpen.domestic?'open':''}`}>
              <li><a href="/north.php" onClick={closeMobile}>NORTH</a></li>
              <li><a href="/west.php" onClick={closeMobile}>WEST</a></li>
              <li><a href="/east.php" onClick={closeMobile}>EAST</a></li>
              <li><a href="/south.php" onClick={closeMobile}>SOUTH</a></li>
            </ul>
          </li>

          <li className="m-accordion">
            <button
              className={`m-acc-btn ${mOpen.international?'open':''}`}
              onClick={()=>toggleMobileSection('international')}
            >
              International <span className="chev">▾</span>
            </button>
            <ul className={`m-sublist ${mOpen.international?'open':''}`}>
              <li><a href="/Thailand-Tour-Packages.php" onClick={closeMobile}>Thailand</a></li>
              <li><a href="/Belgium-Tour-Packages.php" onClick={closeMobile}>Belgium</a></li>
              <li><a href="/Canada-Tour-Packages.php" onClick={closeMobile}>Canada</a></li>
              <li><a href="/Dubai-Tour-Packages.php" onClick={closeMobile}>Dubai</a></li>
              <li><a href="/Singapore-Tour-Packages.php" onClick={closeMobile}>Singapore</a></li>
              <li><a href="/Germany-Tour-Packages.php" onClick={closeMobile}>Germany</a></li>
              <li><a href="/Maldives-Tour-Packages.php" onClick={closeMobile}>Maldives</a></li>
              <li><a href="/Iceland-Tour-Packages.php" onClick={closeMobile}>Iceland</a></li>
              <li><a href="/Malaysia-Tour-Packages.php" onClick={closeMobile}>Malaysia</a></li>
              <li><a href="/Switzerland-Tour-Packages.php" onClick={closeMobile}>Switzerland</a></li>
              <li><a href="/Nepal-Tour-Packages.php" onClick={closeMobile}>Nepal</a></li>
              <li><a href="/international-package-service.php" onClick={closeMobile}>View More Place</a></li>
            </ul>
          </li>

          <li className="m-accordion">
            <button
              className={`m-acc-btn ${mOpen.place?'open':''}`}
              onClick={()=>toggleMobileSection('place')}
            >
              Place <span className="chev">▾</span>
            </button>
            <ul className={`m-sublist ${mOpen.place?'open':''}`}>
              <li><a href="/destinations.php" onClick={closeMobile}>Destinations</a></li>
              <li><a href="/hotel.php" onClick={closeMobile}>Hotels</a></li>
              <li><a href="/gallery.php" onClick={closeMobile}>Gallery</a></li>
            </ul>
          </li>

          <li className="m-accordion">
            <button
              className={`m-acc-btn ${mOpen.packages?'open':''}`}
              onClick={()=>toggleMobileSection('packages')}
            >
              Packages <span className="chev">▾</span>
            </button>
            <ul className={`m-sublist ${mOpen.packages?'open':''}`}>
              <li><a href="/domestic-package-service.php" onClick={closeMobile}>Domestic Packages</a></li>
              <li><a href="/international-package-service.php" onClick={closeMobile}>International Packages</a></li>
            </ul>
          </li>

          <li><a href="/contact.php" onClick={closeMobile}>Contact Us</a></li>
          <li><a href="tel:+918506922777" onClick={closeMobile}>+91-8506922777</a></li>
          <li><a href="/payment_form.html" onClick={closeMobile}>PAY NOW</a></li>
        </ul>
      </div>
    </header>
  );
}
