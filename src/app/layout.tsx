import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "長谷川開発 | DXで、企業と人に笑顔と驚きを。",
  description:
    "長谷川開発（Hasegawa Dev）は、HP制作とアプリ開発で中小企業のデジタル化を支援します。課題の整理から設計・開発・運用まで伴走し、企業とそこで働く人に笑顔と驚きを届けます。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font -- root layout applies to every route, not a single page */}
        <link
          href="https://fonts.googleapis.com/css2?family=Shippori+Mincho+B1:wght@500;600;700;800&family=Noto+Serif+JP:wght@400;500;600;700&family=Zen+Kaku+Gothic+New:wght@400;500;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
