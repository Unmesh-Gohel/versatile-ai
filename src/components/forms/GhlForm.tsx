"use client";

import Script from "next/script";

/**
 * GoHighLevel form "Where are you stuck", embedded from Unmesh's GHL account.
 * Submissions go straight into GoHighLevel. Edit the fields, SMS consent box and
 * thank-you message in GHL (Sites > Forms), not here.
 * form_embed.js resizes the iframe to fit the form once it loads.
 */
const FORM_ID = "Szvo6ZjOLkcm8ylFmTbW";
const GHL_HOST = "https://api.versatileaisolutions.com";

export default function GhlForm() {
  return (
    <>
      <iframe
        src={`${GHL_HOST}/widget/form/${FORM_ID}`}
        style={{ width: "100%", height: "100%", minHeight: 760, border: "none", borderRadius: 8 }}
        id={`inline-${FORM_ID}`}
        data-layout="{'id':'INLINE'}"
        data-trigger-type="alwaysShow"
        data-trigger-value=""
        data-activation-type="alwaysActivated"
        data-activation-value=""
        data-deactivation-type="neverDeactivate"
        data-deactivation-value=""
        data-form-name="Where are you stuck"
        data-height="undefined"
        data-layout-iframe-id={`inline-${FORM_ID}`}
        data-form-id={FORM_ID}
        data-cookie-consent="true"
        data-cookie-consent-provider="auto"
        title="Where are you stuck"
      />
      <Script src={`${GHL_HOST}/js/form_embed.js`} strategy="afterInteractive" />
    </>
  );
}
