import React from 'react';
import { TrainingStep } from '../types';
import { GraduationCap, Users, BookOpen, CheckCircle } from 'lucide-react';

export const TrainingPage: React.FC = () => {
  const steps: TrainingStep[] = [
    {
      title: "新人研修・OJT",
      duration: "入社1年目",
      description: "社会人マナーから保険調剤の基礎まで、座学と実務の両面から学びます。専任のメンターがつくので、分からないことはすぐに質問できる環境です。",
      iconType: 'book'
    },
    {
      title: "フォローアップ研修",
      duration: "入社2〜3年目",
      description: "より専門的な薬学知識や、在宅医療への対応を学びます。定期的な症例検討会に参加し、薬剤師としての引き出しを増やします。",
      iconType: 'users'
    },
    {
      title: "管理職・専門研修",
      duration: "入社4年目以降",
      description: "店舗マネジメントや、認定薬剤師・専門薬剤師の取得を目指します。キャリアパスに応じたオーダーメイドの研修プランを作成します。",
      iconType: 'award'
    }
  ];

  return (
    <div className="bg-brand-50 min-h-screen py-16 animate-fade-in">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-base text-brand-600 font-semibold tracking-wide uppercase">Training System</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            安心の研修制度
          </p>
          <p className="mt-4 max-w-2xl text-xl text-slate-500 mx-auto">
            未経験の方も、ブランクがある方も。あなたのペースに合わせて着実に成長できるプログラムを用意しています。
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line for desktop */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-brand-200" />

          <div className="space-y-12">
            {steps.map((step, index) => (
              <div key={index} className={`relative flex items-center md:justify-between ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                
                {/* Connector Dot */}
                <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 items-center justify-center w-8 h-8 rounded-full bg-brand-500 border-4 border-white shadow">
                  <div className="w-2 h-2 rounded-full bg-white" />
                </div>

                {/* Content Card */}
                <div className="w-full md:w-[45%] bg-white p-8 rounded-xl shadow-md border-l-4 border-brand-500 relative">
                   {/* Mobile Badge */}
                   <div className="md:hidden absolute -top-4 -left-2 bg-brand-600 text-white px-3 py-1 text-sm font-bold rounded-full shadow-sm">
                     STEP {index + 1}
                   </div>

                   <div className="flex items-center mb-4">
                     <div className="p-3 bg-brand-100 rounded-lg text-brand-600 mr-4">
                       {index === 0 ? <BookOpen /> : index === 1 ? <Users /> : <GraduationCap />}
                     </div>
                     <div>
                       <span className="block text-sm font-bold text-brand-500 uppercase tracking-wider">{step.duration}</span>
                       <h3 className="text-xl font-bold text-slate-900">{step.title}</h3>
                     </div>
                   </div>
                   <p className="text-slate-600 leading-relaxed">
                     {step.description}
                   </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Support System */}
        <div className="mt-20 bg-white rounded-2xl p-8 shadow-lg">
          <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">その他のサポート体制</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-start">
              <CheckCircle className="flex-shrink-0 h-6 w-6 text-brand-500 mt-1" />
              <div className="ml-4">
                <h4 className="text-lg font-medium text-slate-900">認定薬剤師取得支援</h4>
                <p className="mt-2 text-slate-600">e-ラーニングの費用全額補助や、研修参加費の補助を行っています。</p>
              </div>
            </div>
            <div className="flex items-start">
              <CheckCircle className="flex-shrink-0 h-6 w-6 text-brand-500 mt-1" />
              <div className="ml-4">
                <h4 className="text-lg font-medium text-slate-900">学会発表サポート</h4>
                <p className="mt-2 text-slate-600">日本薬剤師会学術大会などへの参加・発表を積極的に支援しています。</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};