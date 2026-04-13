import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useStore, PanelId } from './store/useStore';
import Splash from './components/Splash/Splash';
import CodeEditor from './components/CodeEditor/CodeEditor';
import CPUView from './components/Visualizer/CPUView';
import MemoryGrid from './components/Visualizer/MemoryGrid';
import OutputConsole from './components/Console/OutputConsole';
import Controls from './components/Controls/Controls';
import TutorialSidebar from './components/Tutorial/TutorialSidebar';
import ExamplesPanel from './components/Examples/ExamplesPanel';
import OpcodeReference from './components/Reference/OpcodeReference';
import DemosPanel from './components/Demos/DemosPanel';
import DemoViewer from './components/Demos/DemoViewer';
import { SUPPORTED_LANGUAGES } from './i18n';
import './styles/globals.css';
import './styles/layout.css';

const PANEL_CONFIG: { id: PanelId; emoji: string; labelKey: string }[] = [
  { id: 'lessons', emoji: '\u{1F4DA}', labelKey: 'nav.tutorials' },
  { id: 'examples', emoji: '\u{1F4CB}', labelKey: 'nav.examples' },
  { id: 'reference', emoji: '\u{1F4D6}', labelKey: 'nav.reference' },
];

function App() {
  const { t, i18n } = useTranslation();
  const {
    showSplash,
    activePanel, setActivePanel,
    darkMode, toggleDarkMode,
    language, setLanguage,
    showMemoryGrid, toggleMemoryGrid,
    activeDemoId, setActiveDemo,
  } = useStore();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  useEffect(() => {
    i18n.changeLanguage(language);
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language, i18n]);

  const renderPanelContent = () => {
    switch (activePanel) {
      case 'lessons': return <TutorialSidebar />;
      case 'examples': return <ExamplesPanel />;
      case 'reference': return <OpcodeReference />;
      default: return null;
    }
  };

  const showDemoPicker = activeDemoId === '__picker__';

  return (
    <div className="app">
      {/* Splash Screen */}
      {showSplash && <Splash />}

      {/* Header */}
      <header className="app-header" role="banner">
        <div className="app-brand">
          <span className="app-logo" role="img" aria-label="OpenKernel EDU">&#128218;</span>
          <span className="app-title">OpenKernel EDU</span>
        </div>

        <nav className="header-nav" aria-label="Panels">
          {PANEL_CONFIG.map(panel => (
            <button
              key={panel.id}
              className={`nav-btn ${activePanel === panel.id ? 'active' : ''}`}
              onClick={() => setActivePanel(panel.id)}
              aria-pressed={activePanel === panel.id}
            >
              <span className="nav-emoji" aria-hidden="true">{panel.emoji}</span>
              <span className="nav-label">{t(panel.labelKey)}</span>
            </button>
          ))}
          <button
            className={`nav-btn ${showDemoPicker ? 'active' : ''}`}
            onClick={() => setActiveDemo(showDemoPicker ? null : '__picker__')}
            aria-pressed={showDemoPicker}
          >
            <span className="nav-emoji" aria-hidden="true">&#128640;</span>
            <span className="nav-label">{t('nav.demos')}</span>
          </button>
        </nav>

        <div className="header-actions">
          <button
            className={`header-btn ${showMemoryGrid ? 'active' : ''}`}
            onClick={toggleMemoryGrid}
            aria-label="Toggle memory grid"
          >
            &#128190;
          </button>

          <button
            className="header-btn"
            onClick={toggleDarkMode}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {darkMode ? '\u2600\uFE0F' : '\u{1F319}'}
          </button>

          <select
            className="lang-select"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            aria-label="Select language"
          >
            {SUPPORTED_LANGUAGES.map(lang => (
              <option key={lang.code} value={lang.code}>
                {lang.flag} {lang.name}
              </option>
            ))}
          </select>
        </div>
      </header>

      {/* Single Workspace */}
      <main className="workspace">
        {activePanel !== 'none' && (
          <aside className="workspace-panel" role="complementary" aria-label="Side panel">
            {renderPanelContent()}
          </aside>
        )}

        <div className="workspace-center">
          <Controls />
          <div className="editor-wrapper">
            <CodeEditor />
          </div>
          <OutputConsole />
        </div>

        <aside className="workspace-right" role="complementary" aria-label="CPU and Memory visualizer">
          <CPUView />
          {showMemoryGrid && <MemoryGrid />}
        </aside>
      </main>

      {/* Demo Picker Overlay */}
      {showDemoPicker && (
        <div className="overlay-backdrop" onClick={() => setActiveDemo(null)}>
          <div className="overlay-content" onClick={e => e.stopPropagation()}>
            <div className="overlay-header">
              <h2>{t('demos.title')}</h2>
              <button className="overlay-close" onClick={() => setActiveDemo(null)}>&#10005;</button>
            </div>
            <DemosPanel />
          </div>
        </div>
      )}

      {/* Demo Viewer Overlay */}
      {activeDemoId && activeDemoId !== '__picker__' && <DemoViewer />}
    </div>
  );
}

export default App;
