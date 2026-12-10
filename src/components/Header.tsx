import { useEffect, useRef, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';

const links = [ ['about', 'О себе'], ['career', 'Карьера'], ['cases', 'Кейсы'], ['education', 'Образование'], ['skills', 'Навыки'], ['reviews', 'Отзывы'], ['contacts', 'Контакты'] ];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('about');
  const [theme, setTheme] = useState(document.documentElement.dataset.theme || 'light');
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    }, { rootMargin: '-15% 0px -65% 0px' });
    document.querySelectorAll('main > section[id]').forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape' && open) { setOpen(false); menuButton.current?.focus(); }
    }
    window.addEventListener('keydown', escape);
    const mq = matchMedia('(min-width: 1100px)');
    const close = () => { if (mq.matches) setOpen(false); };
    mq.addEventListener('change', close);
    return () => { window.removeEventListener('keydown', escape); mq.removeEventListener('change', close); };
  }, [open]);
  function toggleTheme() {
    const next = theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = next;
    setTheme(next);
    try { localStorage.setItem('portfolio-theme', next); } catch { /* Private mode may block storage. */ }
  }
  return <header className="header">
    <div className="header-inner container">
      <a href="#about" className="brand" aria-label="Егор Колесов — главная" onClick={() => setOpen(false)}>
        <span className="brand-mark">ек<span>.</span></span><span className="brand-name">Егор Колесов</span>
      </a>
      <nav id="navigation" aria-label="Основная навигация" className={open ? 'navigation is-open' : 'navigation'}>
        {links.map(([id, title]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={() => setOpen(false)}>{title}</a>)}
      </nav>
      <div className="header-controls">
        <button className="icon-button" onClick={toggleTheme} aria-label={theme === 'light' ? 'Включить тёмную тему' : 'Включить светлую тему'}>{theme === 'light' ? <Moon size={19} /> : <Sun size={19} />}</button>
        <button ref={menuButton} className="icon-button mobile-toggle" aria-label={open ? 'Закрыть меню' : 'Открыть меню'} aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
    </div>
  </header>;
}
