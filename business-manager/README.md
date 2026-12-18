# ABHE WEAR Business Manager MVP

Mobile-first business operations app packaged with Capacitor for Android.

## Build locally
1. Install Node.js 22 and Java 21.
2. Run `npm install`.
3. Run `npm run copy:web`.
4. Run `npx cap add android`.
5. Run `npx cap sync android`.
6. Run `cd android && ./gradlew assembleDebug`.

APK output: `android/app/build/outputs/apk/debug/app-debug.apk`.

## Data and limitations
This MVP stores records in the browser/app local storage on the device. It is not yet cloud-synced, multi-user, or connected to Shopify, Analytics, or Search Console. SEO text is a draft generator, not live keyword or ranking data. Review all generated content before publishing.

## Features
Products and size/colour stock, low-stock warnings, order recording, expense tracking, estimated revenue/profit, SEO draft generation, tasks, CSV exports.
