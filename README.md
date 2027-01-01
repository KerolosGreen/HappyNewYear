# Happy New Year 2027 — NFC Keepsake Webpage ✨

A mobile-first, animated New Year 2027 webpage crafted to open right from an **NFC tag**! It features:
- **Interactive Fireworks & Sky Lanterns Canvas** (tap anywhere to burst fireworks, 5 burst patterns including hearts & willows, floating wish lanterns saved in `localStorage`)
- **Destination Postcard Gallery** with parallax tilt, stamps, and a full-screen lightbox
- **Scroll-Drawn Constellation Timeline** & progressive rocket-fuse scroll bar
- **Scroll-Synced Happy New Year Music** (3 built-in Web Audio API arrangements: *Auld Lang Syne*, *Midnight Sparkle*, and *Starlight Waltz* — zero broken MP3 links, works offline!)
- **3D Foil Keepsake Letter**, champagne toast confetti cannon, and Grand Finale fireworks mode

## 1. Personalize It (2 minutes)
Open [`config.js`](./config.js) in any text editor and update:
- `friendName` — your friend's name
- `fromName` — your name
- `letterParagraphs` — your personal New Year message
- `places` — swap in your own friend photos by placing `.jpg` / `.png` files inside `./assets/` and updating the filenames

## 2. Publish Online to Get Your NFC Link
NFC tags open a live `https://` web link. Pick whichever free host is easiest:
- **Netlify Drop (fastest):** Go to [app.netlify.com/drop](https://app.netlify.com/drop), drag & drop the entire `new-year-2027` folder, and copy your live `https://...netlify.app` URL!
- **GitHub Pages:** Push the `new-year-2027` folder to a GitHub repository and enable **Settings → Pages → Deploy from branch**.
- **Vercel:** Run `vercel` inside the folder or import the repo at vercel.com.

## 3. Write the URL to Your NFC Tag
1. Get any **NTAG213, NTAG215, or NTAG216** sticker/card/keychain.
2. Install the free **NFC Tools** app (iPhone or Android).
3. Open **Write → Add a record → URL / URI**.
4. Paste your published `https://...` link (include `https://`).
5. Tap **Write** and hold your phone near the NFC tag until it says *Write complete!*.
6. Test it — tapping the tag opens the gift instantly with the golden NFC unlock seal!
