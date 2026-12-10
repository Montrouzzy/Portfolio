import { useState } from 'react';
import { ScanLine, UserRound } from 'lucide-react';
import profile from '../data/profile.json';
import { assetUrl } from '../lib/assets';

export default function About() {
  const [photoFailed, setPhotoFailed] = useState(false);
  const words = profile.headline.split(' ');
  const lastWord = words.pop();
  return <section id="about" className="about-section">
    <div className="container hero">
      <div className="hero-copy">
        <span className="eyebrow"><span className="eyebrow-line" />Персональное портфолио</span>
        <p className="hero-name">{profile.name}</p>
        <h1>{words.join(' ')} <span>{lastWord}</span></h1>
        <p className="hero-intro">{profile.intro}</p>
        <div className="hero-actions"><a className="button primary" href="#cases">Смотреть кейсы</a><a className="button secondary" href="#contacts">Связаться со мной</a></div>
        <div className="hero-caption"><ScanLine size={18} /><span>{profile.specialization}</span></div>
      </div>
      <div className="identity-card">
        <div className="identity-top"><span>Анализ. Структура. Решение.</span><span className="identity-cross">+</span></div>
        <div className="portrait">
          {profile.photo && !photoFailed ? <img src={assetUrl(profile.photo)} alt={profile.name} onError={() => setPhotoFailed(true)} /> : <div className="portrait-placeholder"><span className="monogram" aria-hidden="true">{profile.initials}<span>.</span></span><span className="photo-label"><UserRound size={15} />Место для личной фотографии</span></div>}
        </div>
        <div className="identity-bottom"><div><strong>{profile.name}</strong><span>{profile.status} · Программная инженерия</span></div><span className="identity-badge">ЧГУ</span></div>
      </div>
    </div>
    <div className="container about-bottom"><div><span className="eyebrow">Мой подход</span><h2>Понимать задачу.<br />Видеть систему целиком.</h2></div><div className="about-text">{profile.about.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div></div>
    <div className="container focus-strip">{profile.focus.map(item => <span key={item}><span className="focus-plus">+</span>{item}</span>)}</div>
  </section>;
}
