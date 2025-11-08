import { Metadata } from 'next';

export const metadata: Metadata = {
  title: '会社概要 | BULK',
  description: 'BULKの会社概要、ミッション、ビジョンをご紹介します。',
};

export default function AboutPage() {
  return (
    <div>
      {/* ページヘッダー */}
      <section className="bg-white text-black py-16 border-b border-gray-200">
        <div className="container mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-black">会社概要</h1>
          <p className="text-xl text-gray-600">About Us</p>
        </div>
      </section>

      {/* 会社紹介 */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-3xl font-bold mb-8 text-black">私たちについて</h2>
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 leading-relaxed mb-6">
              BULKは、AI技術を活用した食事管理サービスを提供しています。
              最先端のAI技術と栄養学の知見を組み合わせ、一人ひとりに最適化された食事アドバイスを提供します。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              健康的な生活習慣の実現をサポートし、より良い食生活を通じて、
              皆様のQOL向上に貢献することを目指しています。
            </p>
          </div>
        </div>
      </section>

      {/* ミッション・ビジョン */}
      <section className="py-20 bg-gray-50 border-b border-gray-200">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* ミッション */}
            <div className="p-8 bg-white border border-gray-200 hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-bold mb-4 text-black">ミッション</h3>
              <p className="text-gray-600 leading-relaxed">
                AI技術を活用し、誰もが簡単に健康的な食事管理ができる環境を提供する。
                一人ひとりに寄り添った食事アドバイスで、より良い食生活の実現をサポートします。
              </p>
            </div>

            {/* ビジョン */}
            <div className="p-8 bg-white border border-gray-200 hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-bold mb-4 text-black">ビジョン</h3>
              <p className="text-gray-600 leading-relaxed">
                食事AIエージェントのリーディングカンパニーとして、
                すべての人が健康で豊かな食生活を送れる社会を実現する。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 会社情報 */}
      <section className="py-20 bg-white border-b border-gray-200">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-3xl font-bold mb-8 text-black">会社情報</h2>
          <div className="border border-gray-200 overflow-hidden">
            <table className="w-full">
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 bg-gray-50 font-semibold w-1/3 text-gray-700">会社名</td>
                  <td className="px-6 py-4 text-gray-800">BULK</td>
                </tr>
                <tr className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 bg-gray-50 font-semibold text-gray-700">設立</td>
                  <td className="px-6 py-4 text-gray-800">-</td>
                </tr>
                <tr className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 bg-gray-50 font-semibold text-gray-700">代表者</td>
                  <td className="px-6 py-4 text-gray-800">中尾 竜也</td>
                </tr>
                <tr className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 bg-gray-50 font-semibold text-gray-700">所在地</td>
                  <td className="px-6 py-4 text-gray-800">
                    -
                  </td>
                </tr>
                <tr className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 bg-gray-50 font-semibold text-gray-700">電話番号</td>
                  <td className="px-6 py-4 text-gray-800">-</td>
                </tr>
                <tr className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 bg-gray-50 font-semibold text-gray-700">メールアドレス</td>
                  <td className="px-6 py-4 text-gray-800">info@bulk.jp</td>
                </tr>
                <tr className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 bg-gray-50 font-semibold text-gray-700">事業内容</td>
                  <td className="px-6 py-4 text-gray-800">
                    食事AIエージェントの開発・提供
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 沿革 */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-3xl font-bold mb-8 text-black">沿革</h2>
          <div className="space-y-8">
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-32 font-bold text-black">2024年</div>
              <div className="flex-1 border-l-2 border-gray-200 pl-6">
                <p className="text-gray-600">BULK設立、食事AIエージェント事業を開始</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
