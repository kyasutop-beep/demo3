import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-800 text-white">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">グリーンリーフ薬局</h3>
            <p className="text-slate-400 text-sm">
              〒100-0001<br />
              東京都千代田区千代田1-1-1<br />
              TEL: 03-1234-5678
            </p>
          </div>
          <div className="md:text-right">
             <p className="text-slate-400 text-sm">
               地域とともに、健康な未来へ。<br />
               私たちと一緒に働きませんか？
             </p>
          </div>
        </div>
        <div className="mt-8 border-t border-slate-700 pt-8 text-center">
          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} GreenLeaf Pharmacy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};