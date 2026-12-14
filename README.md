# ABHE WEAR — AI Business Growth Assistant

A mobile-friendly starter dashboard for ABHE WEAR.

## Free mobile setup
This starter dashboard is a static web app and does not require Replit, Node.js, or a paid app builder.

1. Open this repository on GitHub.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch **main** and folder **/(root)**, then Save.
5. When GitHub Pages provides a URL, open it on your Android phone in Chrome.
6. In Chrome, open the menu and choose **Add to Home screen**.

## Build the Android APK
1. Open the [Actions page](https://github.com/khuramabbas2263-jpg/Abhe-Wear/actions).
2. Select **Build ABHE WEAR Android APK** and open its latest run.
3. Wait for the run to finish successfully.
4. Under **Artifacts**, tap **ABHE-WEAR-Android-APK** to download the ZIP.
5. Open the ZIP on Android, extract `app-debug.apk`, and tap it to install. Allow Chrome or your file manager to install unknown apps if Android asks.

## Included in this starter
- Responsive overview dashboard
- Social content draft composer
- Manual approve/reject queue
- Setup placeholders for Instagram, Facebook Pages, TikTok, YouTube and WhatsApp Business
- Shopify SEO setup workspace
- Browser-local draft storage

## Important limitations
This is a starter UI, not yet a connected AI automation service. It does not currently publish posts, connect social accounts, call AI models, inspect a live Shopify store, or provide live SEO reports. The repository now includes a GitHub Actions workflow that builds a basic installable Android APK from this starter dashboard. Real AI generation, social publishing, and live SEO still require secure backend services, official OAuth/API approvals, and sometimes paid API usage. Do not put passwords, API keys, or access tokens in this repository or browser code.

## Planned stages
1. Secure backend and AI draft generation
2. Official social platform OAuth and publishing, always behind manual approval
3. Shopify Admin API integration and real SEO checks
4. Analytics, scheduling and reporting
5. Android app packaging using a cloud build workflow
