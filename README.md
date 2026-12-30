# Offline Messenger (Connect)

A one-page web app for chatting with nearby phones and laptops on the **same Wi-Fi**, with no
internet and no server. Open it in a browser, add it to the home screen, and it keeps working offline.

## What it does

- **Pair by QR code**: one device shows a QR, the other scans it. After the first pairing,
  devices find each other again by themselves.
- **Chats and groups**, typing indicator and read ticks.
- **Photos, videos and any file**, sent directly over the Wi-Fi after the other person accepts.
- **Voice notes and one-to-one voice calls.**
- **Temporary chats** whose messages are not saved.
- **App PIN** (optional), **backup and restore** to a file.

## How it works

- Devices talk directly with WebRTC data channels, which are encrypted in transit.
- The connection handshake travels by QR code. When the phone happens to be online, a free
  public relay (the PeerJS cloud server, `0.peerjs.com`) carries only the short, end-to-end
  encrypted handshake, so pairing needs a single scan. Messages and files never go through it.
- Everything saved on the device (ID, name, pairings, messages) is encrypted with AES-GCM in
  IndexedDB, with a browser key or a key from your app PIN.
- `sw.js` (service worker) keeps a copy of the app so it opens with no internet.

## Use it

The app is the single file `index.html`. It needs **HTTPS** (or `localhost`) for the camera,
microphone and offline mode, so the easiest way is GitHub Pages:
**https://its-r-k.github.io/Connect/**

On Android, open that link in Chrome and choose **Install app** (or *Add to Home screen*).
On iPhone, use Safari's **Share → Add to Home Screen**.

Both devices must be on the same Wi-Fi or hotspot. Some public or office Wi-Fi networks block
devices from seeing each other ("client isolation"); a phone hotspot always works.

### Run it locally

```bash
python3 -m http.server 8000
# then open http://localhost:8000 on this computer
```

## Files

| File | What |
|---|---|
| `index.html` | The whole app (HTML, CSS, JS, the jsQR and QR-code libraries, icons) |
| `sw.js` | Offline cache |
| `manifest.webmanifest`, `icon-192.png`, `icon-512.png` | Lets Android install it as an app |

When you change `index.html`, also bump `CACHE` in `sw.js` so installed copies pick up the new version.
