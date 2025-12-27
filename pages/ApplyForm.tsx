import React, { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';

export const ApplyForm: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    qualification: 'pharmacist',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setSubmitted(true);
      window.scrollTo(0, 0);
    }, 800);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-brand-50 flex items-center justify-center px-4 animate-fade-in">
        <div className="max-w-lg w-full bg-white rounded-2xl shadow-xl p-8 text-center">
          <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-6">
            <CheckCircle className="h-10 w-10 text-brand-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">ご応募ありがとうございます</h2>
          <p className="text-slate-600 mb-8">
            内容を確認の上、採用担当より3営業日以内にご連絡させていただきます。
          </p>
          <button
            onClick={() => setSubmitted(false)} // Reset for demo purposes
            className="text-brand-600 hover:text-brand-800 font-medium underline"
          >
            フォームに戻る
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen py-16 animate-fade-in">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
            エントリーフォーム
          </h2>
          <p className="mt-4 text-lg text-slate-500">
            以下のフォームに必要事項をご入力ください。<br className="hidden sm:block" />
            見学のみのご希望もお気軽にご連絡ください。
          </p>
        </div>

        <div className="bg-slate-50 py-8 px-6 shadow rounded-lg sm:px-10 border border-slate-200">
          <form className="mb-0 space-y-6" onSubmit={handleSubmit}>
            
            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-slate-700">
                お名前 <span className="text-red-500">*</span>
              </label>
              <div className="mt-1">
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="appearance-none block w-full px-3 py-3 border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-brand-500 focus:border-brand-500 sm:text-sm"
                  placeholder="山田 太郎"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-700">
                メールアドレス <span className="text-red-500">*</span>
              </label>
              <div className="mt-1">
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="appearance-none block w-full px-3 py-3 border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-brand-500 focus:border-brand-500 sm:text-sm"
                  placeholder="example@green-leaf.jp"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-slate-700">
                電話番号
              </label>
              <div className="mt-1">
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  className="appearance-none block w-full px-3 py-3 border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-brand-500 focus:border-brand-500 sm:text-sm"
                  placeholder="090-1234-5678"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Qualification */}
            <div>
              <label htmlFor="qualification" className="block text-sm font-medium text-slate-700">
                保有資格・希望職種
              </label>
              <div className="mt-1">
                <select
                  id="qualification"
                  name="qualification"
                  className="block w-full px-3 py-3 border border-slate-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-brand-500 focus:border-brand-500 sm:text-sm"
                  value={formData.qualification}
                  onChange={handleChange}
                >
                  <option value="pharmacist">薬剤師（正社員）</option>
                  <option value="pharmacist_part">薬剤師（パート）</option>
                  <option value="student">薬学生（見学・インターン）</option>
                  <option value="assistant">調剤事務</option>
                </select>
              </div>
            </div>

            {/* Message */}
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-slate-700">
                ご質問・ご要望など
              </label>
              <div className="mt-1">
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className="appearance-none block w-full px-3 py-3 border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-brand-500 focus:border-brand-500 sm:text-sm"
                  placeholder="勤務開始日のご相談や、店舗見学の希望日時などをご記入ください。"
                  value={formData.message}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Submit Button */}
            <div>
              <button
                type="submit"
                className="w-full flex justify-center items-center py-4 px-4 border border-transparent rounded-md shadow-sm text-lg font-bold text-white bg-brand-600 hover:bg-brand-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-500 transition-colors"
              >
                上記の内容で送信する
                <Send className="ml-2 h-5 w-5" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};