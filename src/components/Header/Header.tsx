import { useState, useEffect } from 'react';
import { FaBars, FaMoon, FaSun, FaTimes } from 'react-icons/fa';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import favicon from '../../assets/img/favicon.png';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`bg-white dark:bg-gray-950 transition-all duration-300 ${
      isScrolled ? 'fixed top-0 left-0 right-0 z-50 shadow-lg dark:shadow-gray-950/40' : 'relative'
    }`}>
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center gap-3">
            {!isScrolled && (
              <img
                src={favicon}
                alt="Logo"
                className="w-10 h-10 object-contain"
              />
            )}
            {isScrolled && (
              <div className="text-xl font-bold transition-colors duration-300 text-gray-900 dark:text-white">
                {t('Maksym Halimon', 'Максим Халімон')}
              </div>
            )}
          </div>
          <div className="flex items-center space-x-4">
            <ul className="hidden md:flex space-x-6">
              <li><a href="#about" className={`transition-colors duration-300 hover:text-linkedin-500 ${
                isScrolled ? 'text-gray-700 dark:text-gray-200' : 'text-gray-600 dark:text-gray-200'
              }`}>{t('About', 'Про мене')}</a></li>
              <li><a href="#skills" className={`transition-colors duration-300 hover:text-linkedin-500 ${
                isScrolled ? 'text-gray-700 dark:text-gray-200' : 'text-gray-600 dark:text-gray-200'
              }`}>{t('Skills', 'Навички')}</a></li>
              <li><a href="#services" className={`transition-colors duration-300 hover:text-linkedin-500 ${
                isScrolled ? 'text-gray-700 dark:text-gray-200' : 'text-gray-600 dark:text-gray-200'
              }`}>{t('Services', 'Послуги')}</a></li>
              <li><a href="#projects" className={`transition-colors duration-300 hover:text-linkedin-500 ${
                isScrolled ? 'text-gray-700 dark:text-gray-200' : 'text-gray-600 dark:text-gray-200'
              }`}>{t('Projects', 'Проєкти')}</a></li>
              <li><a href="#contact" className={`transition-colors duration-300 hover:text-linkedin-500 ${
                isScrolled ? 'text-gray-700 dark:text-gray-200' : 'text-gray-600 dark:text-gray-200'
              }`}>{t('Contact', 'Контакт')}</a></li>
            </ul>
            
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`md:hidden p-2 rounded transition-colors ${
                isScrolled ? 'text-gray-900 dark:text-white' : 'text-gray-700 dark:text-gray-100'
              }`}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <FaTimes className="w-6 h-6" /> : <FaBars className="w-6 h-6" />}
            </button>

            <button
              onClick={toggleTheme}
              className="h-10 px-3 py-2 bg-linkedin-500 text-white rounded-md font-medium hover:bg-linkedin-600 transition-all duration-300 hover:scale-105 btn-no-border"
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              title={theme === 'dark' ? 'Light theme' : 'Dark theme'}
            >
              {theme === 'dark'
                ? <FaSun className="h-5 w-5 text-yellow-300" aria-hidden="true" />
                : <FaMoon className="h-5 w-5 text-yellow-300" aria-hidden="true" />}
            </button>

            <button
              onClick={() => setLanguage(language === 'en' ? 'uk' : 'en')}
              className="h-10 px-3 py-2 bg-linkedin-500 text-white rounded-md font-medium hover:bg-linkedin-600 transition-all duration-300 hover:scale-105 btn-no-border"
              aria-label="Toggle language"
            >
              {language === 'en' ? 'UKR' : 'ENG'}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden pb-4 border-t border-gray-200 dark:border-gray-700">
            <ul className="flex flex-col space-y-3 pt-4">
              <li><a onClick={() => setIsMobileMenuOpen(false)} href="#about" className={`block py-2 transition-colors hover:text-linkedin-500 ${
                isScrolled ? 'text-gray-700 dark:text-gray-200' : 'text-gray-600 dark:text-gray-200'
              }`}>{t('About', 'Про мене')}</a></li>
              <li><a onClick={() => setIsMobileMenuOpen(false)} href="#skills" className={`block py-2 transition-colors hover:text-linkedin-500 ${
                isScrolled ? 'text-gray-700 dark:text-gray-200' : 'text-gray-600 dark:text-gray-200'
              }`}>{t('Skills', 'Навички')}</a></li>
              <li><a onClick={() => setIsMobileMenuOpen(false)} href="#services" className={`block py-2 transition-colors hover:text-linkedin-500 ${
                isScrolled ? 'text-gray-700 dark:text-gray-200' : 'text-gray-600 dark:text-gray-200'
              }`}>{t('Services', 'Послуги')}</a></li>
              <li><a onClick={() => setIsMobileMenuOpen(false)} href="#projects" className={`block py-2 transition-colors hover:text-linkedin-500 ${
                isScrolled ? 'text-gray-700 dark:text-gray-200' : 'text-gray-600 dark:text-gray-200'
              }`}>{t('Projects', 'Проєкти')}</a></li>
              <li><a onClick={() => setIsMobileMenuOpen(false)} href="#contact" className={`block py-2 transition-colors hover:text-linkedin-500 ${
                isScrolled ? 'text-gray-700 dark:text-gray-200' : 'text-gray-600 dark:text-gray-200'
              }`}>{t('Contact', 'Контакт')}</a></li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
