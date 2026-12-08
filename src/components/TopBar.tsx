'use client';
import { useSettings } from '@/lib/settings';
import Icon from './Icon';

export function Toggles() {
  const { theme, lang, toggleTheme, toggleLang } = useSettings();
  return (
    <span className="tgs">
      <button className="tg th" onClick={toggleTheme} aria-label="Light / dark mode" aria-pressed={theme === 'dark'}>
        <i className="l"><Icon n="sun" /></i><i className="r"><Icon n="moon" /></i>
        <b><Icon n="sun" className="sun" /><Icon n="moon" className="moon" /></b>
      </button>
      <button className={`tg lg${lang === 'ar' ? ' ar' : ''}`} onClick={toggleLang} aria-label="English / العربية" aria-pressed={lang === 'ar'}>
        <i className="l">EN</i><i className="r">ع</i>
        <b><s className="e">EN</s><s className="a">ع</s></b>
      </button>
    </span>
  );
}

export default function TopBar() {
  const { t } = useSettings();
  return (
    <div className="ann"><div className="wrap"><span>{t.ann}</span><Toggles /></div></div>
  );
}
