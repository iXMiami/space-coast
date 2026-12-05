/* Space Coast · configuration
   Forms run in DEMONSTRATION MODE while endpoints are null: they validate,
   show what would be sent, and never claim a request was delivered.
   To go live, set an endpoint that accepts JSON POST (e.g. Formspree,
   a Netlify Function, or the client's CRM webhook) and set demo:false. */
window.SC_CONFIG = {
  demo: true,
  endpoints: {
    crew: null,   // e.g. "https://formspree.io/f/xxxxxxx"
    apply: null
  },
  defaultLang: "en",
  langs: ["en", "es", "pt"]
};
