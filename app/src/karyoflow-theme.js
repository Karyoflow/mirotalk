/**
 * Karyoflow theme for self-hosted MiroTalk P2P.
 *
 * MiroTalk merges these CSS custom properties over its built-in themes.
 * Overriding "dark" (MiroTalk's default theme) gives every user the Karyoflow look
 * without having to pick it in MiroTalk's settings.
 *
 * Used from MiroTalk's app/src/config.js:   themes: require('./karyoflow-theme.js'),
 *
 * Colours mirror the Karyoflow web app (client/app/globals.css):
 *   primary #2547D0 (#4F6EF7 on dark), accent/teal #0EA5A4, navy #0d1530 / #0a1128.
 */
module.exports = {
    dark: {
        '--body-bg': 'radial-gradient(120% 120% at 0% 0%, #1b2a5c 0%, #0d1530 45%, #0a1128 100%)',
        '--msger-bg': 'linear-gradient(180deg, #121c3a 0%, #0b1226 100%)',
        '--msger-private-bg': 'linear-gradient(180deg, #121c3a 0%, #0b1226 100%)',
        '--wb-bg': 'radial-gradient(#16224a, #0a1128)',
        '--elem-border-color': '1px solid rgba(191, 219, 254, 0.16)',
        '--navbar-bg': 'rgba(13, 21, 48, 0.72)',
        '--select-bg': '#16224a',
        '--tab-btn-active': '#2547D0',
        '--box-shadow': '0px 12px 32px 0px rgba(2, 6, 23, 0.55)',
        '--left-msg-bg': '#1a2750',
        '--right-msg-bg': '#2547D0',
        '--private-msg-bg': '#5b2a86',
        '--btn-bar-bg-color': 'rgba(255, 255, 255, 0.96)',
        '--btn-bar-color': '#0d1530',
        '--btns-bg-color': 'rgba(24, 38, 70, 0.72)',
        '--dd-color': '#4F6EF7',
        '--room-switch-accent': '#0EA5A4',
        '--toggle-off-bg': '#1f2b52',
        '--toggle-on-bg': '#0EA5A4',
        '--toggle-on-ink': '#ffffff',
        '--swal-confirm-bg': '#2547D0',
        '--swal-neutral-bg': '#1f2b52',
    },
};
