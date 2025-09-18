import { useEffect, useMemo, useRef, useState } from 'react';
import './HeroSlider.css';

const slides = [
  { img:'/images/badrinath-banner.webp', title:'Welcome to Jingle Holiday Bazar Pvt Ltd.', sub:'The Badrinath', cta:'https://wa.link/9hwu05' },
  { img:'/images/rameshwarm-banner.webp', title:'Welcome to Jingle Holiday Bazar Pvt Ltd.', sub:'Rameshwaram', cta:'https://wa.link/9hwu05' },
  { img:'/images/jaipur.webp', title:'Welcome to Jingle Holiday Bazar Pvt Ltd.', sub:'The Pink City Of Jaipur', cta:'https://wa.link/9hwu05' },
  { img:'/images/registan.webp', title:'Welcome to Jingle Holiday Bazar Pvt Ltd.', sub:'Rajasthan', cta:'https://wa.link/9hwu05' },
  { img:'/images/himalay.webp', title:'Welcome to Jingle Holiday Bazar Pvt Ltd.', sub:'Himalayas Mountain range in Asia', cta:'https://wa.link/9hwu05' },
  { img:'/images/akshardham-temple.webp', title:'Welcome to Jingle Holiday Bazar Pvt Ltd.', sub:'New Delhi, NCR', cta:'https://wa.link/9hwu05' },
  { img:'/images/goechala-banner.webp', title:'Welcome to Jingle Holiday Bazar Pvt Ltd.', sub:'Goechala, Sikkim', cta:'https://wa.link/9hwu05' },
  { img:'/images/darjeeling-banner.webp', title:'Welcome to Jingle Holiday Bazar Pvt Ltd.', sub:'Darjeeling, West Bengal', cta:'https://wa.link/9hwu05' },
  { img:'/images/pondicherry-banner.webp', title:'Welcome to Jingle Holiday Bazar Pvt Ltd.', sub:'Pondicherry, Puducherry', cta:'https://wa.link/9hwu05' },
];

export default function HeroSlider(){
  const [index,setIndex] = useState(0);
  const timerRef = useRef(null);

  const go = (dir) => {
    setIndex(i => (i + dir + slides.length) % slides.length);
  };

  const to = (i) => setIndex(i);

  const startAuto = () => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(()=>setIndex(i => (i+1) % slides.length), 2000);
  };

  useEffect(()=>{
    startAuto();
    return ()=> clearInterval(timerRef.current);
  },[]);

  const current = useMemo(()=>slides[index], [index]);

  return (
    <section className="hero">
      <div
        className="hero-slide"
        style={{backgroundImage:`url(${current.img})`}}
        onMouseEnter={()=>clearInterval(timerRef.current)}
        onMouseLeave={startAuto}
      >
        <div className="overlay">
          <div className="cap" data-anim>
            <h3>{current.title}</h3>
            <p>{current.sub}</p>
            {/* <a className="btn" style={{alignContent:"center"}} href={current.cta} target="_blank" rel="noreferrer">Contact</a> */}
          </div>
        </div>

        <button className="nav prev" aria-label="Previous" onClick={()=>go(-1)}>‹</button>
        <button className="nav next" aria-label="Next" onClick={()=>go(1)}>›</button>

        <div className="dots">
          {slides.map((_,i)=>(
            <button
              key={i}
              className={`dot ${i===index?'active':''}`}
              onClick={()=>to(i)}
              aria-label={`Go to slide ${i+1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
