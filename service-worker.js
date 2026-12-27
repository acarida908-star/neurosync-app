/**
 * Shows reminders while NeuroSync is closed. They arrive locked, and the browser has already
 * opened them with a key that never leaves this device.
 */
globalThis.addEventListener('push', (event) => {
  event.waitUntil(show(event.data));
});

async function show(data) {
  let message = {};
  try {
    message = data.json();
  } catch {
    // An iPhone takes the permission away from apps that get a message and show nothing.
  }
  const {
    title = 'NeuroSync',
    body = 'Something is coming up.',
    ...rest
  } = message.notification ?? {};
  // The app says this one by itself, so there is no need for a second sound.
  const silent = Boolean(message.saidInApp && (await openPage())?.focused);
  await globalThis.registration.showNotification(title, {
    body,
    silent,
    tag: rest.tag,
    lang: rest.lang,
    icon: 'icon-192.png',
    data: { address: rest.navigate ?? globalThis.registration.scope },
  });
}

globalThis.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(open(event.notification.data.address));
});

/** An app that is open already goes to the right screen without starting over. */
async function open(address) {
  const page = await openPage();
  if (!page) return globalThis.clients.openWindow(address);
  page.postMessage({ type: 'neurosync:open', address });
  return page.focus();
}

async function openPage() {
  const pages = await globalThis.clients.matchAll({ type: 'window', includeUncontrolled: true });
  const ours = pages.filter(({ url }) => url.startsWith(globalThis.registration.scope));
  return ours.find(({ focused }) => focused) ?? ours[0];
}

// A new version takes over at once. It keeps nothing that an open page could miss.
globalThis.addEventListener('install', () => globalThis.skipWaiting());
globalThis.addEventListener('activate', (event) => {
  event.waitUntil(globalThis.clients.claim());
});

globalThis.neurosyncFiles = {"name":"neurosync-4c79e7c248fb","files":["_expo/static/js/web/WebBrowser-ca028f1ca46e73306fd30993bbbf0f63.js","_expo/static/js/web/entry-5843ba2eace2d1385a5981dda7d7a4a1.js?v=2e5268f6","_expo/static/js/web/index-126b653bce22ad4ce69fc26a38b2eb57.js","_expo/static/js/web/worker-ec671c09da26d742b22301f51178d0c0.js?v=2e5268f6","apple-touch-icon.png","assets/assets/backgrounds/galaxy-tall-dark.4b1671c4279f58cfc18f3029ec106de4.webp","assets/assets/backgrounds/galaxy-tall-light.ba1825dc40929d2d1818ddde4fa7eee0.webp","assets/assets/backgrounds/galaxy-wide-dark.b51c5d56facce453445f1266b14fcc9d.webp","assets/assets/backgrounds/galaxy-wide-light.577f0b09886dbb5588b629d11321fa95.webp","assets/assets/branding/logo-primary-dark.61b99e6fa1fcaeb10af89b64f495daa3.png","assets/assets/branding/logo-primary-light.0ce67cb5e877d4b1f4cab38b52b61c76.png","assets/node_modules/@expo-google-fonts/inter/400Regular/Inter_400Regular.51b6ad87261f18b6433ec52871ddfabc.ttf","assets/node_modules/@expo-google-fonts/inter/500Medium/Inter_500Medium.137ab18bace28dd0bd83eb3b8ed2bc54.ttf","assets/node_modules/@expo-google-fonts/inter/600SemiBold/Inter_600SemiBold.a5f35888d2da465de352e0dcfaf33324.ttf","assets/node_modules/@expo-google-fonts/jetbrains-mono/500Medium/JetBrainsMono_500Medium.9200bf1d80f2f4947b496a2e6ab2e224.ttf","assets/node_modules/@expo-google-fonts/space-grotesk/600SemiBold/SpaceGrotesk_600SemiBold.b7bae4f584fc5d817de4178708946eb0.ttf","assets/node_modules/@expo-google-fonts/space-grotesk/700Bold/SpaceGrotesk_700Bold.52e5e29a7805a81bac01a170e45d103d.ttf","assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","assets/node_modules/expo-sqlite/web/wa-sqlite/wa-sqlite.5e61fe84c4a4f49e0b1a33661b45c791.wasm","favicon.svg","icon-192.png","icon-512.png","./","site.webmanifest"]};
/**
 * Keeps a copy of NeuroSync itself on the phone, in the version built by scripts/build-link.mjs. So
 * it opens without a connection, and Recovery Mode and the way to help are always there.
 *
 * The page is asked for anew every time, which brings an update at once. The names of its files say
 * what is in them, so a copy of those is as good as new. The build puts the list of them in front.
 */
{
  const { name, files } = globalThis.neurosyncFiles;
  const OURS = 'neurosync-';
  /** How long a slow connection may take before the copy is good enough. */
  const PATIENCE = 2500;

  const isNamedByContent = (file) => /^(_expo|assets)\//.test(file);

  globalThis.addEventListener('install', (event) => {
    event.waitUntil(
      caches
        .open(name)
        .then((copy) =>
          copy.addAll(
            files.map(
              (file) => new Request(file, isNamedByContent(file) ? {} : { cache: 'no-cache' }),
            ),
          ),
        ),
    );
  });

  // Other pages can live at the same address, and they may keep copies too.
  globalThis.addEventListener('activate', (event) => {
    event.waitUntil(
      caches
        .keys()
        .then((all) => all.filter((each) => each.startsWith(OURS) && each !== name))
        .then((old) => Promise.all(old.map((each) => caches.delete(each)))),
    );
  });

  globalThis.addEventListener('fetch', (event) => {
    const { request } = event;
    if (request.method !== 'GET' || !request.url.startsWith(globalThis.registration.scope)) return;
    const isFile = /\.\w+$/.test(new URL(request.url).pathname);
    // Sound is asked for in pieces, which a copy can't answer.
    if (request.headers.has('range')) return;
    if (request.mode === 'navigate' ? isFile : !isFile) return;
    event.respondWith(isFile ? fileFor(request) : pageFor(request));
  });

  const fileFor = async (request) =>
    (await (await caches.open(name)).match(request)) ?? fetch(request);

  async function pageFor(request) {
    const kept = await (await caches.open(name)).match(globalThis.registration.scope);
    const fresh = fetch(request);
    if (!kept) return fresh;
    const tooLong = new Promise((resolve) => setTimeout(resolve, PATIENCE));
    const first = await Promise.race([fresh.catch(() => null), tooLong]);
    // Every address inside the app is "not found" to the host, which then shows the app.
    return first && first.status < 500 ? first : kept;
  }
}
