import { useState } from 'react';
import './Gallery.css';

const tabs = [
  {
    id:'north', label:'NORTH INDIA', items: [
      {img:'/images/Red-Fort.webp', caption:'New Delhi', href:'Delhi-NCR.php'},
      {img:'/images/Shimla1.webp', caption:'Shimla', href:'Himachal-Pradesh.php'},
      {img:'/images/Taj-mahal.webp', caption:'Agra', href:'Agra-Uttar-Pradesh.php'},
      {img:'/images/Manali1-1.webp', caption:'Kullu and Manali', href:'Kullu-Manali-Himachal-Pradesh.php'},
      {img:'/images/Mussoorie1.webp', caption:'Mussoorie and Dehradun', href:'Mussoorie-Dehradun-Uttarakhand.php'},
      {img:'/images/Khajjiar.webp', caption:'Dalhousie', href:'Dalhousie-Himachal-Pradesh.php'},
      {img:'/images/Jim-Corbett.webp', caption:'Jim Corbett National Park', href:'Jim-Corbett-Uttarakhand.php'},
      {img:'/images/Jallianwala-Bagh_1000X650_220618.webp', caption:'Amritsar', href:'Amritsar-Punjab.php'},
    ]
  },
  {
    id:'east', label:'EAST INDIA', items: [
      {img:'/images/Kaziranga.jpg', caption:'Kaziranga National Park', href:'Kaziranga-National-Park-Assam.php'},
      {img:'/images/Tsomgo-Lake.jpg', caption:'Tsomgo Lake', href:'Tsomgo-Lake-Sikkim.php'},
      {img:'/images/Ziro-Valley.jpg', caption:'Ziro Valley', href:'Ziro-Valley-Arunachal-Pradesh.php'},
      {img:'/images/Goechala.jpg', caption:'Goechala', href:'Goechala-Sikkim.php'},
      {img:'/images/Cherrapunji.jpg', caption:'Cherrapunji and Mawsynram', href:'Cherrapunji-Mawsynram-Meghalaya.php'},
      {img:'/images/Pelling.jpg', caption:'Pelling', href:'Pelling-Sikkim.php'},
      {img:'/images/Gangtok.jpg', caption:'Gangtok', href:'Gangtok-Sikkim.php'},
      {img:'/images/Gorichen-Peak.jpg', caption:'Gorichen Peak', href:'Gorichen-Peak-Arunachal-Pradesh.php'},
    ]
  },
  {
    id:'west', label:'WEST INDIA', items: [
      {img:'/images/Goa-beaches.jpg', caption:'Goa', href:'Goa.php'},
      {img:'/images/2021006-1895800595.jpg', caption:'Mumbai', href:'Mumbai.php'},
      {img:'/images/1539784236_1514009275_mahabaleshwar.jpg', caption:'Mahabaleshwar', href:'Mahabaleshwar.php'},
      {img:'/images/Sydney_point_panchghani.jpg', caption:'Panchgani', href:'Panchgani.php'},
      {img:'/images/Karla-Caves.jpg', caption:'Khandala', href:'Khandala.php'},
      {img:'/images/rajmachi-fort-trek-lonavala.jpg', caption:'Lonavla', href:'Lonavla.php'},
      {img:'/images/dandeli-wildlife.jpg', caption:'Dandeli National Park', href:'Dandeli-National-Park.php'},
      {img:'/images/SHIRDI.jpg', caption:'Shirdi', href:'Shirdi.php'},
    ]
  },
  {
    id:'south', label:'SOUTH INDIA', items: [
      {img:'/images/Bangalore-Karnataka-1.jpg', caption:'Bangalore', href:'Bangalore-Karnataka.php'},
      {img:'/images/Coorg-1.jpg', caption:'Coorg', href:'Coorg-Karnataka.php'},
      {img:'/images/Chennai-1.jpg', caption:'Chennai', href:'Chennai-Tamil-Nadu.php'},
      {img:'/images/Gokarna-1.jpg', caption:'Gokarna', href:'Gokarna-Karnataka.php'},
      {img:'/images/Hampi-1.jpg', caption:'Hampi', href:'Hampi-Karataka.php'},
      {img:'/images/Pondicherry-1.jpg', caption:'Pondicherry', href:'Pondicherry.php'},
      {img:'/images/Munnar-Kerala-1.jpg', caption:'Munnar', href:'Munnar-Kerala.php'},
      {img:'/images/Kanyakumari-1.jpg', caption:'Kanyakumari', href:'Kanyakumari-Tamil-Nadu.php'},
    ]
  },
];

export default function GalleryTabs(){
  const [active, setActive] = useState('north');

  const current = tabs.find(t=>t.id===active);

  return (
    <section className="section">
      <h2 className="section-title">EXPLORE INDIA</h2>
      <p className="section-sub">
        India is a vibrant land of startling contrasts where both the traditional and modern worlds meet.
        The world's seventh largest nation by area and the second largest in terms of population, India boasts a rich
        heritage that's the result of centuries of different cultures and religions leaving their mark.
      </p>
      <div className="container">
        <div className="tabs">
          {tabs.map(t=>(
            <button
              key={t.id}
              className={`tab ${active===t.id?'active':''}`}
              onClick={()=>setActive(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="gallery-grid">
          {current.items.map((it,idx)=>(
            <a key={idx} className="g-card" href={it.href}>
              <img src={it.img} alt={it.caption}/>
              <p>{it.caption}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
