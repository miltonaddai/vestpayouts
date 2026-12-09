import Script from "next/script";

/** Google tag container from Google Ads. */
const TAG_ID = "GTM-NCHTN5RV";

export function GoogleTag() {
  return (
    <>
      <Script id="google-tag-src" src={`https://www.googletagmanager.com/gtm.js?id=${TAG_ID}`} strategy="afterInteractive" />
      <Script id="google-tag-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());`}
      </Script>
    </>
  );
}
