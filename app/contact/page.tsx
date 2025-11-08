'use client';

import { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    company: '',
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // フォーム送信のシミュレーション（実際にはAPIエンドポイントに送信）
    setTimeout(() => {
      console.log('Form data:', formData);
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({
        company: '',
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      });

      // 3秒後にステータスをリセット
      setTimeout(() => setSubmitStatus('idle'), 3000);
    }, 1000);
  };

  return (
    <div>
      {/* ページヘッダー */}
      <section className="bg-white text-black py-16 border-b border-gray-200">
        <div className="container mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-black">お問い合わせ</h1>
          <p className="text-xl text-gray-600">Contact Us</p>
        </div>
      </section>

      {/* お問い合わせフォーム */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-black">お気軽にお問い合わせください</h2>
            <p className="text-gray-700">
              サービスに関するご質問やご相談など、どんなことでもお気軽にお問い合わせください。<br />
              担当者より2営業日以内にご連絡いたします。
            </p>
          </div>

          {submitStatus === 'success' && (
            <div className="mb-8 p-4 bg-green-50 border border-green-600 text-green-700 rounded-lg">
              お問い合わせありがとうございます。内容を確認の上、担当者よりご連絡いたします。
            </div>
          )}

          <form onSubmit={handleSubmit} className="border border-gray-200 p-8 bg-white">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              {/* 会社名 */}
              <div>
                <label htmlFor="company" className="block text-gray-700 font-semibold mb-2">
                  会社名
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-white border border-gray-300 text-black focus:border-black outline-none transition"
                  placeholder="株式会社○○○○"
                />
              </div>

              {/* お名前 */}
              <div>
                <label htmlFor="name" className="block text-gray-700 font-semibold mb-2">
                  お名前 <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 bg-white border border-gray-300 text-black focus:border-black outline-none transition"
                  placeholder="山田 太郎"
                />
              </div>

              {/* メールアドレス */}
              <div>
                <label htmlFor="email" className="block text-gray-700 font-semibold mb-2">
                  メールアドレス <span className="text-red-600">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 bg-white border border-gray-300 text-black focus:border-black outline-none transition"
                  placeholder="example@company.com"
                />
              </div>

              {/* 電話番号 */}
              <div>
                <label htmlFor="phone" className="block text-gray-700 font-semibold mb-2">
                  電話番号
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-white border border-gray-300 text-black focus:border-black outline-none transition"
                  placeholder="03-1234-5678"
                />
              </div>
            </div>

            {/* お問い合わせ種別 */}
            <div className="mb-6">
              <label htmlFor="subject" className="block text-gray-700 font-semibold mb-2">
                お問い合わせ種別 <span className="text-red-600">*</span>
              </label>
              <select
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 bg-white border border-gray-300 text-black rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
              >
                <option value="">選択してください</option>
                <option value="service">サービスについて</option>
                <option value="estimate">お見積もり</option>
                <option value="support">サポート</option>
                <option value="other">その他</option>
              </select>
            </div>

            {/* お問い合わせ内容 */}
            <div className="mb-6">
              <label htmlFor="message" className="block text-gray-700 font-semibold mb-2">
                お問い合わせ内容 <span className="text-red-600">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="w-full px-4 py-2 bg-white border border-gray-300 text-black rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition resize-none"
                placeholder="お問い合わせ内容をご記入ください"
              />
            </div>

            {/* プライバシーポリシー */}
            <div className="mb-6">
              <label className="flex items-start">
                <input
                  type="checkbox"
                  required
                  className="mt-1 mr-2 accent-black"
                />
                <span className="text-gray-700 text-sm">
                  <a href="#" className="text-black hover:text-gray-600 underline transition-colors">プライバシーポリシー</a>に同意する <span className="text-red-600">*</span>
                </span>
              </label>
            </div>

            {/* 送信ボタン */}
            <div className="text-center">
              <button
                type="submit"
                disabled={isSubmitting}
                className={`px-8 py-3 bg-black text-white font-semibold transition-colors ${
                  isSubmitting
                    ? 'opacity-50 cursor-not-allowed'
                    : 'hover:bg-gray-800'
                }`}
              >
                {isSubmitting ? '送信中...' : '送信する'}
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* お問い合わせ先情報 */}
      <section className="py-20 bg-gray-50 border-t border-gray-200">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-12 text-black">その他のお問い合わせ方法</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* 電話 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-black text-white flex items-center justify-center text-3xl mx-auto mb-4 font-bold">
                📞
              </div>
              <h3 className="text-xl font-bold mb-2 text-black">電話</h3>
              <p className="text-gray-600 mb-2">平日 9:00-18:00</p>
              <p className="text-lg font-semibold text-black">03-XXXX-XXXX</p>
            </div>

            {/* メール */}
            <div className="text-center">
              <div className="w-16 h-16 bg-black text-white flex items-center justify-center text-3xl mx-auto mb-4 font-bold">
                ✉️
              </div>
              <h3 className="text-xl font-bold mb-2 text-black">メール</h3>
              <p className="text-gray-600 mb-2">24時間受付</p>
              <p className="text-lg font-semibold text-black">info@yourcompany.com</p>
            </div>

            {/* 来社 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-black text-white flex items-center justify-center text-3xl mx-auto mb-4 font-bold">
                🏢
              </div>
              <h3 className="text-xl font-bold mb-2 text-black">来社</h3>
              <p className="text-gray-600 mb-2">事前予約制</p>
              <p className="text-sm text-gray-600">東京都千代田区○○○○</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
