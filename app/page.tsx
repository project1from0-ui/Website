import Link from 'next/link';

export default function Home() {
  return (
    <div>
      {/* ヒーローセクション */}
      <section className="bg-white text-black border-b border-gray-100">
        <div className="container mx-auto px-6 py-24 md:py-32">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-black">
              AI技術で実現する<br />パーソナライズ食事管理
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-600">
              あなただけの食事AIエージェントが、<br />
              健康的な生活をサポートします
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/services"
                className="bg-black text-white px-8 py-3 font-semibold hover:bg-gray-800 transition-colors text-center"
              >
                サービスを見る
              </Link>
              <Link
                href="/contact"
                className="border-2 border-black text-black px-8 py-3 font-semibold hover:bg-black hover:text-white transition-colors text-center"
              >
                お問い合わせ
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 特徴セクション */}
      <section className="py-20 bg-gray-50 border-b border-gray-100">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-black">
            BULKの強み
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* 特徴1 */}
            <div className="p-8 bg-white border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-black text-white flex items-center justify-center mb-4 text-2xl font-bold">
                🤖
              </div>
              <h3 className="text-xl font-bold mb-3 text-black">AI技術</h3>
              <p className="text-gray-600">
                最先端のAI技術を活用し、一人ひとりに最適化された食事プランを提供します。
              </p>
            </div>

            {/* 特徴2 */}
            <div className="p-8 bg-white border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-black text-white flex items-center justify-center mb-4 text-2xl font-bold">
                📊
              </div>
              <h3 className="text-xl font-bold mb-3 text-black">データ分析</h3>
              <p className="text-gray-600">
                栄養バランスや進捗を可視化し、継続的な健康管理をサポートします。
              </p>
            </div>

            {/* 特徴3 */}
            <div className="p-8 bg-white border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-black text-white flex items-center justify-center mb-4 text-2xl font-bold">
                💬
              </div>
              <h3 className="text-xl font-bold mb-3 text-black">24時間対応</h3>
              <p className="text-gray-600">
                AIエージェントがいつでもあなたの食事に関する質問に答えます。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* サービス紹介セクション */}
      <section className="py-20 bg-white border-b border-gray-100">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-black">
            主なサービス
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="border border-gray-200 p-6 hover:shadow-lg transition-shadow bg-white">
              <h3 className="text-2xl font-bold mb-3 text-black">パーソナライズ食事プラン</h3>
              <p className="text-gray-600 mb-4">
                AIがあなたの目標、体質、好みを分析し、最適な食事プランを自動生成します。
              </p>
              <Link href="/services" className="text-black font-semibold hover:text-gray-600 transition-colors">
                詳しく見る →
              </Link>
            </div>

            <div className="border border-gray-200 p-6 hover:shadow-lg transition-shadow bg-white">
              <h3 className="text-2xl font-bold mb-3 text-black">栄養バランス分析</h3>
              <p className="text-gray-600 mb-4">
                食事内容を記録するだけで、AIが栄養バランスを自動分析し改善提案を行います。
              </p>
              <Link href="/services" className="text-black font-semibold hover:text-gray-600 transition-colors">
                詳しく見る →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTAセクション */}
      <section className="bg-gray-50 text-black py-16">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-black">
            食事AIエージェントを始めてみませんか？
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
      </section>
    </div>
  );
}
