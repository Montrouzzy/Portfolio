import { useEffect } from 'react';
import Header from './components/Header';
import About from './sections/About';
import { Career, Cases, Education, Skills, Reviews, Contacts } from './sections/PortfolioSections';
import profile from './data/profile.json';

export default function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } });
    }, { threshold: .06 });
    document.querySelectorAll('.section > .container').forEach(el => { el.classList.add('reveal'); observer.observe(el); });
    return () => observer.disconnect();
  }, []);
  return <><a className="skip-link" href="#main">Перейти к содержимому</a><Header /><main id="main"><About /><Career /><Cases /><Education /><Skills /><Reviews /><Contacts /></main><footer className="footer"><div className="container footer-inner"><a href="#about" className="footer-name">{profile.name}<span>Персональное портфолио</span></a><span>Анализировать. Проектировать. Создавать.</span><a href="#about">В начало</a></div></footer></>;
}
