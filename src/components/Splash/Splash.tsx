import { useTranslation } from 'react-i18next';
import { useStore } from '../../store/useStore';
import { SUPPORTED_LANGUAGES } from '../../i18n';
import './Splash.css';

export default function Splash() {
  const { t } = useTranslation();
  const { setShowSplash, language, setLanguage } = useStore();

  return (
    <div className="splash" role="dialog" aria-label="OpenKernel EDU">
      <div className="splash-bg" />

      <div className="splash-content">
        <div className="splash-hero">
          <h1 className="splash-title">OpenKernel EDU</h1>
          <p className="splash-tagline">{t('splash.tagline')}</p>
          <p className="splash-subtitle">{t('splash.subtitle')}</p>

          <button
            className="splash-cta"
            onClick={() => setShowSplash(false)}
            autoFocus
          >
            &#9654;&#65039; {t('splash.cta')}
          </button>
        </div>

        <div className="splash-langs">
          {SUPPORTED_LANGUAGES.map(lang => (
            <button
              key={lang.code}
              className={`splash-lang ${language === lang.code ? 'active' : ''}`}
              onClick={() => setLanguage(lang.code)}
              aria-label={lang.name}
            >
              {lang.flag}
            </button>
          ))}
        </div>

        <div className="splash-stats">
          <span className="splash-stat">23 opcodes</span>
          <span className="splash-dot">&middot;</span>
          <span className="splash-stat">10 lessons</span>
          <span className="splash-dot">&middot;</span>
          <span className="splash-stat">3 live OS demos</span>
          <span className="splash-dot">&middot;</span>
          <span className="splash-stat">6 languages</span>
        </div>
      </div>
    </div>
  );
}
