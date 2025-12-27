import React from 'react';
import { PageView } from '../types';
import { Menu, X, Leaf } from 'lucide-react';

interface HeaderProps {
  currentPage: PageView;
  onNavigate: (page: PageView) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const navItems = [
    { label: 'ホーム', value: PageView.TOP },
    { label: '先輩インタビュー', value: PageView.INTERVIEWS },
    { label: '研修制度', value: PageView.TRAINING },
  ];

  const handleNavClick = (page: PageView) => {
    onNavigate(page);
    setIsMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-brand-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div 
            className="flex items-center cursor-pointer" 
            onClick={() => handleNavClick(PageView.TOP)}
          >
            <div className="bg-brand-100 p-2 rounded-full mr-3">
              <Leaf className="h-6 w-6 text-brand-600" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-brand-800 tracking-tight">グリーンリーフ薬局</h1>
              <p className="text-xs text-brand-600">薬剤師採用特設サイト</p>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8 items-center">
            {navItems.map((item) => (
              <button
                key={item.value}
                onClick={() => handleNavClick(item.value)}
                className={`text-sm font-medium transition-colors duration-200 ${
                  currentPage === item.value
                    ? 'text-brand-700 border-b-2 border-brand-500'
                    : 'text-slate-500 hover:text-brand-600'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => handleNavClick(PageView.ENTRY)}
              className="ml-4 bg-brand-600 hover:bg-brand-700 text-white px-6 py-3 rounded-full font-bold shadow-lg transform transition hover:-translate-y-0.5"
            >
              エントリーする
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-slate-500 hover:text-brand-600 p-2"
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 absolute w-full shadow-xl">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.value}
                onClick={() => handleNavClick(item.value)}
                className={`block w-full text-left px-3 py-4 rounded-md text-base font-medium ${
                  currentPage === item.value
                    ? 'bg-brand-50 text-brand-700'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-4">
              <button
                onClick={() => handleNavClick(PageView.ENTRY)}
                className="w-full bg-brand-600 text-white px-4 py-4 rounded-lg font-bold text-center shadow"
              >
                エントリーフォームへ
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};