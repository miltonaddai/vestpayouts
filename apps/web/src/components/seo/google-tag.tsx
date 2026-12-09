import Script from "next/script";

/** Google tag container from Google Ads. Override with NEXT_PUBLIC_GOOGLE_TAG_ID, or set it to "off" to disable. */
const TAG_ID = process.env.NEXT_PUBLIC_GOOGLE_TAG_ID?.trim() || "GTM-NCHTN5RV";

export function GoogleTag() {
  if (!/^(GTM|G|AW)-[A-Z0-9]+$/i.test(TAG_ID)) return null;
  return (
    <>
      <Script id="google-tag-src" src={`https://www.googletagmanager.com/gtm.js?id=${TAG_ID}`} strategy="afterInteractive" />
      <Script id="google-tag-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());`}
      </Script>
    </>
  );
}
