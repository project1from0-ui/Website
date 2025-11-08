import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'お問い合わせ | BULK',
  description: '食事AIエージェントに関するご質問やご相談など、お気軽にお問い合わせください。',
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
