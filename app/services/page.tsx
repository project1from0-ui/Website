import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'サービス | BULK',
  description: 'BULKが提供する食事AIエージェントサービスをご紹介します。',
};

export default function ServicesPage() {
  const services = [
    {
      title: 'パーソナライズされた食事プラン',
      description: 'AIがあなたの目標、体質、好みを分析し、最適な食事プランを提案します。',
      features: [
        '個人の目標に合わせたカロリー・栄養バランス設定',
        '食物アレルギーや好き嫌いへの対応',
        '日々の体調や活動量に応じた動的な調整',
        '簡単な質問に答えるだけで最適化',
      ],
      icon: '🍽️',
    },
    {
      title: '栄養バランス分析',
      description: '食事内容を記録するだけで、AIが栄養バランスを自動分析し、改善提案を行います。',
      features: [
        '写真を撮るだけで食事内容を自動認識',
        'リアルタイムな栄養素分析',
        '不足しがちな栄養素の可視化',
        '改善アドバイスの提供',
      ],
      icon: '📊',
    },
    {
      title: 'AIによる食事アドバイス',
      description: '24時間365日、AIエージェントがあなたの食事に関する質問に答えます。',
      features: [
        'いつでも相談できるAIチャット',
        'レシピの提案',
        '外食時のメニュー選びのサポート',
        '栄養に関する疑問への回答',
      ],
      icon: '🤖',
    },
    {
      title: '進捗管理とモチベーション維持',
      description: '目標達成に向けた進捗を可視化し、継続的なサポートを提供します。',
      features: [
        '体重・体脂肪率の推移グラフ',
        '目標達成度の可視化',
        'マイルストーン達成時の通知',
        '継続のためのリマインド機能',
      ],
      icon: '📈',
    },
  ];

  return (
    <div>
      {/* ページヘッダー */}
      <section className="bg-white text-black py-16 border-b border-gray-200">
        <div className="container mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-black">サービス</h1>
          <p className="text-xl text-gray-600">Our Services</p>
        </div>
      </section>

      {/* サービス紹介 */}
      <section className="py-20 bg-white border-b border-gray-100">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-black">
              AI技術で実現する<br />
              パーソナライズされた食事管理
            </h2>
            <p className="text-xl text-gray-600">
              一人ひとりに最適化された食事AIエージェントが、あなたの健康的な生活をサポートします
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 p-8 hover:shadow-lg transition-shadow"
              >
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-2xl font-bold mb-3 text-black">{service.title}</h3>
                <p className="text-gray-600 mb-6">{service.description}</p>
                <div className="border-t border-gray-200 pt-6">
                  <h4 className="font-semibold mb-3 text-black">主な機能</h4>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="text-black mr-2">✓</span>
                        <span className="text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 導入フロー */}
      <section className="py-20 bg-gray-50 border-b border-gray-100">
        <div className="container mx-auto px-6 max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-black">
            ご利用の流れ
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-black text-white flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl font-bold mb-2 text-black">登録</h3>
              <p className="text-gray-600">
                簡単な質問に答えて<br />アカウントを作成
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-black text-white flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="text-xl font-bold mb-2 text-black">目標設定</h3>
              <p className="text-gray-600">
                目標体重や<br />食事の好みを入力
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-black text-white flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="text-xl font-bold mb-2 text-black">AIプラン作成</h3>
              <p className="text-gray-600">
                最適な食事プランを<br />自動生成
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-black text-white flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                4
              </div>
              <h3 className="text-xl font-bold mb-2 text-black">開始</h3>
              <p className="text-gray-600">
                AIと一緒に<br />健康的な食生活を実現
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="border border-gray-200 p-12 text-center bg-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-black">
              食事AIエージェントを試してみませんか？
            </h2>
            <p className="text-xl mb-8 text-gray-600">
              あなたに最適化された食事管理で、健康的な生活を実現しましょう
            </p>
            <Link
              href="/contact"
              className="inline-block bg-black text-white px-8 py-3 font-semibold hover:bg-gray-800 transition-colors"
            >
              お問い合わせはこちら
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
