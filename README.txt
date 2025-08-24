# Shree Ram Shalaka — Web Build (Cleaned from Cordova APK)

This folder is a browser-ready version of your Cordova app.
Cordova-specific scripts were removed, 'deviceready' listeners were adapted,
and simple browser shims were added.

## Deploy (Netlify)
1. Create a new site → Deploy manually.
2. Drag & drop this entire folder.
3. Add custom domain: religious.yourdomain.com → follow CNAME instructions.

## Deploy (Vercel)
1. Create a new project → Import this folder (or push to GitHub and import).
2. Framework preset: "Other".
3. Build command: none (static).
4. Output directory: the project root.
5. Add domain religious.yourdomain.com.

## IONOS DNS
- Add `religious` CNAME to the host target shown by Netlify/Vercel.
- Wait for SSL to issue automatically.

## Notes
- Cordova plugins don't run in browsers; we added small shims to avoid errors.
- If you see any feature missing (camera, file), you'll need web equivalents.
