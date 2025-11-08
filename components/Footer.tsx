import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-200 text-black">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* 会社情報 */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-black">BULK</h3>
            <p className="text-gray-600 mb-4">
              AI技術で食事管理を革新し、<br />
              健康的な生活をサポートします。
            </p>
          </div>

          {/* クイックリンク */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-black">クイックリンク</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-600 hover:text-black transition-colors">
                  ホーム
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-600 hover:text-black transition-colors">
                  会社概要
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-600 hover:text-black transition-colors">
                  サービス
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-600 hover:text-black transition-colors">
                  お問い合わせ
                </Link>
              </li>
            </ul>
          </div>

          {/* お問い合わせ情報 */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-black">お問い合わせ</h3>
            <ul className="space-y-2 text-gray-600">
              <li>〒100-0001</li>
              <li>東京都千代田区○○○○</li>
              <li>TEL: 03-XXXX-XXXX</li>
              <li>Email: info@yourcompany.com</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-8 pt-8 text-center text-gray-600">
          <p>&copy; {currentYear} BULK. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
