import React from 'react';
import { InterviewProfile } from '../types';
import { Quote } from 'lucide-react';

export const InterviewsPage: React.FC = () => {
  const interviews: InterviewProfile[] = [
    {
      id: 1,
      name: "田中 健太",
      role: "管理薬剤師 / 入社5年目",
      image: "https://picsum.photos/seed/pharmacist_male_1/400/400",
      quote: "地域の患者様に顔を覚えてもらえるのが一番のやりがいです。",
      description: "総合病院前の店舗を経て、現在は地域密着型の店舗で管理薬剤師をしています。最初は不安もありましたが、先輩方の手厚いサポートのおかげで、今では若手の育成にも携わっています。"
    },
    {
      id: 2,
      name: "鈴木 美咲",
      role: "一般薬剤師 / 入社2年目",
      image: "https://picsum.photos/seed/pharmacist_female_1/400/400",
      quote: "研修制度が充実しているので、未経験分野でも自信がつきました。",
      description: "新卒で入社しました。大学では学べなかった実践的な投薬指導や、在宅医療の現場に触れることができ、毎日が勉強です。福利厚生もしっかりしているので、長く働ける安心感があります。"
    },
    {
      id: 3,
      name: "佐藤 優子",
      role: "パート薬剤師 / ママさん薬剤師",
      image: "https://picsum.photos/seed/pharmacist_female_2/400/400",
      quote: "子育てと仕事の両立ができる、理解のある職場です。",
      description: "子供が小さいので時短勤務を利用しています。急な発熱でお休みをいただくこともありますが、スタッフみんなが嫌な顔ひとつせずフォローしてくれるので、本当に感謝しています。"
    }
  ];

  return (
    <div className="bg-white min-h-screen py-16 animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-base text-brand-600 font-semibold tracking-wide uppercase">Interviews</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            働く人の声
          </p>
          <p className="mt-4 max-w-2xl text-xl text-slate-500 mx-auto">
            グリーンリーフ薬局で活躍する先輩たちに、仕事のやりがいや職場の雰囲気について聞きました。
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-3 lg:gap-8">
          {interviews.map((person) => (
            <div key={person.id} className="flex flex-col rounded-2xl shadow-lg overflow-hidden bg-slate-50 hover:shadow-xl transition-shadow duration-300">
              <div className="flex-shrink-0">
                <img className="h-56 w-full object-cover" src={person.image} alt={person.name} />
              </div>
              <div className="flex-1 p-6 flex flex-col justify-between">
                <div className="flex-1">
                  <p className="text-sm font-medium text-brand-600">
                    {person.role}
                  </p>
                  <div className="block mt-2">
                    <p className="text-xl font-semibold text-slate-900">
                      {person.name}
                    </p>
                    <div className="mt-4 relative">
                       <Quote className="absolute top-0 left-0 text-brand-200 h-8 w-8 -translate-x-2 -translate-y-2" />
                       <p className="relative z-10 text-lg font-medium text-slate-800 italic indent-6">
                        {person.quote}
                       </p>
                    </div>
                    <p className="mt-4 text-base text-slate-600 leading-relaxed">
                      {person.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};