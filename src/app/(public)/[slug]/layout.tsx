/**
 * Korean pages (/ko and every page under it) link the Korean fonts. Their
 * stylesheet describes 620 font slices in about 28 KB compressed, so it
 * loads only here: other languages never download it. React places the link
 * in the page head, so Korean text has its font from the first paint.
 */
export default async function LanguageLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <>
      {slug === 'ko' && (
        // eslint-disable-next-line @next/next/no-css-tags -- a static file in public/, on Korean pages only
        <link
          rel="stylesheet"
          href="/fonts/ko/korean.css"
          precedence="default"
        />
      )}
      {children}
    </>
  );
}
