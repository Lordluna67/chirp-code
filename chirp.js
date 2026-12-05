(function installChirpStartupSplash() {
  if (window.__chirpSplashInstalled || !document.body) return;
  window.__chirpSplashInstalled = true;

  const startupHideStyle = document.createElement("style");
  startupHideStyle.id = "chirp-startup-hide-style";
  startupHideStyle.textContent = `
    html, body { background: #000 !important; }
    body > *:not(#chirp-startup-splash-host) { visibility: hidden !important; }
    #chirp-startup-splash-host { visibility: visible !important; }
  `;
  (document.head || document.documentElement).appendChild(startupHideStyle);

  const blue = "#4B91F5";
  const assetBase = window.CHIRP_ASSET_BASE || "https://cdn.jsdelivr.net/gh/Lordluna67/chirp-code@main/assets/";
  const logoUrl = assetBase.replace(/\/?$/, "/") + "chirp-logo.png?splash=20261124-v1";
  const host = document.createElement("div");
  host.id = "chirp-startup-splash-host";
  host.style.cssText = "position:fixed;inset:0;z-index:2147483647;display:block;pointer-events:auto;";
  const root = host.attachShadow({ mode: "open" });
  root.innerHTML = `
    <style>
      :host{position:fixed;inset:0;z-index:2147483647;display:block}
      #screen{position:fixed;inset:0;z-index:2147483647;background:#000;color:#fff;display:flex;align-items:center;justify-content:center;overflow:hidden;padding:24px;font:14px/1.5 Arial,Helvetica,sans-serif;opacity:1;visibility:visible}
      #stream{position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:2}
      #path{fill:none;stroke:${blue};stroke-width:12;stroke-linecap:round;filter:none}
      #container{position:relative;z-index:5;display:flex;flex-direction:column;align-items:center;justify-content:center}
      #logo-wrap{position:relative;width:230px;height:230px}
      #liquid-logo{position:absolute;inset:0;opacity:0;overflow:hidden;-webkit-mask-image:url("${logoUrl}");mask-image:url("${logoUrl}");-webkit-mask-size:contain;mask-size:contain;-webkit-mask-position:center;mask-position:center;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;mask-mode:alpha}
      #liquid-fill{position:absolute;width:190%;height:180%;left:-45%;bottom:-140%;background:${blue};border-radius:45%;transform:rotate(-8deg)}
      #liquid-fill:before{content:"";position:absolute;width:160%;height:45px;top:-25px;left:-30%;background:${blue};border-radius:50%}
      #liquid-logo.fill{opacity:1}
      #liquid-logo.fill #liquid-fill{animation:liquidFlow 1.5s cubic-bezier(.2,.8,.3,1) forwards}
      @keyframes liquidFlow{0%{bottom:-140%;transform:rotate(-10deg) scaleX(.7)}25%{bottom:-90%;transform:rotate(6deg) scaleX(1.1)}50%{bottom:-50%;transform:rotate(-4deg) scaleX(.95)}75%{bottom:-15%;transform:rotate(3deg) scaleX(1.04)}100%{bottom:0;transform:rotate(0) scaleX(1)}}
      #liquid-logo.disappear{animation:liquidDisappear 1.4s ease-in-out forwards}
      @keyframes liquidDisappear{0%,35%{opacity:1}70%{opacity:.45}100%{opacity:0}}
      #logo{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;opacity:0;transform:scale(1.01)}
      #logo.show{animation:logoAppear 1.4s ease-in-out forwards}
      @keyframes logoAppear{0%{opacity:0;transform:scale(1.01)}25%{opacity:.15}55%{opacity:.55}80%{opacity:.9}100%{opacity:1;transform:scale(1)}}
      #title{margin-top:25px;font-size:90px;font-weight:700;letter-spacing:12px;color:${blue};opacity:0;animation:textAppear .6s ease-out forwards}
      @keyframes textAppear{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
      #status{position:fixed;left:16px;right:16px;bottom:53px;margin:0;text-align:center;color:#777;font-size:12px;letter-spacing:.04em;z-index:10}
      #copyright{position:fixed;bottom:21px;left:50%;transform:translateX(-50%);color:${blue};font-size:12px;letter-spacing:1px;white-space:nowrap;opacity:0;z-index:10}
      #copyright.show{animation:copyrightAppear .5s ease forwards}
      @keyframes copyrightAppear{from{opacity:0}to{opacity:1}}
      #screen.exiting{opacity:0;visibility:hidden;pointer-events:none;transition:opacity .55s ease,visibility .55s ease}
      @media(max-width:600px){#logo-wrap{width:180px;height:180px}#title{font-size:50px;letter-spacing:7px}#copyright{font-size:10px;bottom:18px}#status{font-size:11px;bottom:44px}}
      @media(prefers-reduced-motion:reduce){#title{animation:none;opacity:1}#stream{display:none}}
    </style>
    <div id="screen" role="status" aria-live="polite">
      <svg id="stream" viewBox="0 0 1920 1080" preserveAspectRatio="none" aria-hidden="true"><path id="path" d="M 2100 120 C 1800 -120, 1400 0, 1120 230 C 850 450, 1450 510, 1570 720 C 1680 950, 1100 1100, 680 830 C 420 660, 480 350, 960 500" /></svg>
      <div id="container">
        <div id="logo-wrap">
          <div id="liquid-logo"><div id="liquid-fill"></div></div>
          <img id="logo" alt="Chirp logo" />
        </div>
        <div id="title">CHIRP</div>
      </div>
      <p id="status">Starting Chirp…</p>
      <div id="copyright">© 2026 Chirp. All rights reserved.</div>
    </div>
  `;
  document.body.appendChild(host);

  const screen = root.getElementById("screen");
  const path = root.getElementById("path");
  const liquidLogo = root.getElementById("liquid-logo");
  const logo = root.getElementById("logo");
  const copyright = root.getElementById("copyright");
  logo.src = logoUrl;

  let animationFinished = false;
  let appReady = false;
  let removed = false;

  function finishIfReady() {
    if (!animationFinished || !appReady || removed) return;
    removed = true;
    screen.classList.add("exiting");
    setTimeout(() => {
      host.remove();
      startupHideStyle.remove();
    }, 600);
  }

  window.__chirpSplashAppReady = function () {
    appReady = true;
    finishIfReady();
  };

  try {
    const length = path.getTotalLength();
    path.style.strokeDasharray = `0 ${length}`;
    let progress = 0;
    function animateStream() {
      progress = Math.min(1, progress + 0.006);
      const currentDistance = progress * length;
      const trailLength = 280 + Math.sin(progress * Math.PI * 5) * 70;
      const startDistance = Math.max(0, currentDistance - trailLength);
      path.style.strokeDasharray = `${currentDistance - startDistance} ${length}`;
      path.style.strokeDashoffset = -startDistance;
      if (progress < 1) {
        requestAnimationFrame(animateStream);
        return;
      }
      path.style.opacity = "0";
      liquidLogo.classList.add("fill", "disappear");
      logo.classList.add("show");
      setTimeout(() => {
        copyright.classList.add("show");
        animationFinished = true;
        finishIfReady();
      }, 2200);
    }
    setTimeout(animateStream, 350);
  } catch (error) {
    console.warn("Chirp splash animation could not run:", error);
    animationFinished = true;
    finishIfReady();
  }

  setTimeout(() => {
    appReady = true;
    finishIfReady();
  }, 20000);
})();

(function keepChirpTabTitleGeneric() {
  const desiredTitle = "New Tab";
  const setTitle = () => {
    if (document.title !== desiredTitle) document.title = desiredTitle;
  };
  setTitle();
  const titleElement = document.querySelector("title");
  if (titleElement && typeof MutationObserver !== "undefined") {
    new MutationObserver(setTitle).observe(titleElement, {
      childList: true,
      subtree: true,
      characterData: true
    });
  }
})();

const firebaseConfig = {
      apiKey: "AIzaSyBbFH9U0Kd3IAN6Ah92mH9JsARIkkt3mPk",
      authDomain: "chatroom-42628.firebaseapp.com",
      databaseURL: "https://chatroom-42628-default-rtdb.firebaseio.com",
      projectId: "chatroom-42628",
      storageBucket: "chatroom-42628.firebasestorage.app",
      messagingSenderId: "1089718026157",
      appId: "1:1089718026157:web:f5037cfb671f85d801ab24",
      measurementId: "G-6483C9BZ0C"
    };

    firebase.initializeApp(firebaseConfig);
    const auth = firebase.auth();
    const db = firebase.database();

    let currentUserIsAdmin = false;
    let currentUserIsModerator = false;
    let currentUserIsJuniorModerator = false;
    let currentChannel = "general";
    let usersCache = {};
    const usernameOGBadgeCache = Object.create(null);
    const adminRoleCache = Object.create(null);
    const usernameOGBadgeRequests = Object.create(null);
    let replyTarget = null;
    let profileRequestCounter = 0;
    let pingListeners = {};
    let pingSessionStartedAt = 0;
    let leaderboardRef = null;
    let leaderboardHandler = null;
    let clansChannelsRef = null;
    let clansChannelsHandler = null;
    let clansLevelsRef = null;
    let clansLevelsHandler = null;
    const CHAT_XP_PER_AWARD = 20;
    const CHAT_XP_COOLDOWN = 60 * 1000;
    const PUBLIC_CHANNELS = ["general", "leaks"];
    let privateChannels = {};
    let channelNameStyles = {};
    let clanByMemberUid = Object.create(null);
    let halloweenEventEnabled = false;
    let halloweenEventRef = null;
    let halloweenEventHandler = null;
    let thanksgivingEventEnabled = false;
    let thanksgivingEventRef = null;
    let thanksgivingEventHandler = null;
    let christmasEventEnabled = false;
    let christmasEventRef = null;
    let christmasEventHandler = null;
    const THANKSGIVING_DAILY_BASE_TOKENS = 100;
    const THANKSGIVING_DAILY_GROWTH_RATE = 0.45;
    const THANKSGIVING_DAILY_COOLDOWN = 24 * 60 * 60 * 1000;
    const THANKSGIVING_WHEEL_COST = 300;
    const THANKSGIVING_TURKEYS = [
      { key: "baby", label: "Baby Turkey", segmentPercent: 80, asset: "baby-turkey.png", emoji: "🐣" },
      { key: "regular", label: "Turkey", segmentPercent: 15, asset: "turkey.png", emoji: "🦃" },
      { key: "giant", label: "Giant Turkey", segmentPercent: 4, asset: "giant-turkey.png", emoji: "🦃" },
      { key: "golden", label: "Golden Turkey", segmentPercent: 1, asset: "golden-turkey.png", emoji: "🦃" }
    ];
    const THANKSGIVING_COLLECTION_KEYS = ["baby", "regular", "giant"];
    const THANKSGIVING_ASSET_VERSION = "20261123-golden-turkey-art-v2";
    const CHRISTMAS_DAILY_BASE_TOKENS = 100;
    const CHRISTMAS_DAILY_GROWTH_RATE = 0.45;
    const CHRISTMAS_DAILY_COOLDOWN = 24 * 60 * 60 * 1000;
    const CHRISTMAS_WHEEL_COST = 300;
    const CHRISTMAS_COLLECTIBLES = [
      { key: "elf", label: "Elf", segmentPercent: 80, asset: "elf.png", emoji: "🧝" },
      { key: "tree", label: "Christmas Tree", segmentPercent: 15, asset: "christmas-tree.png", emoji: "🎄" },
      { key: "santa", label: "Santa", segmentPercent: 4, asset: "santa.png", emoji: "🎅" },
      { key: "golden", label: "Golden Santa", segmentPercent: 1, asset: "golden-santa.png", emoji: "🎅" }
    ];
    const CHRISTMAS_COLLECTION_KEYS = ["elf", "tree", "santa"];
    const CHRISTMAS_ASSET_VERSION = "20261130-christmas-event-v1";
    let banStatusRef = null;
    let banStatusHandler = null;
    const HALLOWEEN_THEME_REGEX = /\b(halloween|pumpkin|ghost|spooky|witch|skeleton|candy|trick|treat|haunted|monster|vampire|bat|costume|cobweb|spider|zombie|boo|cauldron|jack[ -]?o[ -]?lantern)\b/i;
    const temporaryPrivateChannelAccess = new Set();
    let notificationItems = [];
    let notificationListeners = [];
    let notificationIds = new Set();
    let notificationReadIds = new Set();
    let notificationSessionStart = 0;
    let notificationInitialBadges = null;
    let notificationInitialChannels = null;
    let notificationInitialMessages = new Set();
    let notificationOwnMessageChannels = {};
    const MUTE_DURATION = 5 * 60 * 1000;

    let SWEAR_FILTER_RULES = [];
    let profanityFilterLoaded = false;
    const BUILTIN_HATE_FILTER_ENTRIES = [
      {
        id: "builtin-anti-black-slur-variants",
        severity: 5,
        tags: ["hate", "racism"],
        match: [
          "nigger", "niggers", "nigga", "niggas",
          "nlgger", "nlggers", "nlgga", "nlggas",
          "n1gger", "n1ggers", "n1gga", "n1ggas",
          "n!gger", "n!ggers", "n!gga", "n!ggas",
          "ni99er", "ni99ers", "ni99a", "ni99as",
          "n1gg3r", "n1gg3rs", "n1gg4", "n1gg4s",
          "nigg3r", "nigg3rs", "nigg4", "nigg4s"
        ]
      },
      {
        id: "builtin-ethnic-hate-slurs",
        severity: 4,
        tags: ["hate", "ethnic-slur"],
        match: [
          "kike", "kikes", "kyke", "kykes", "k1ke", "k!ke",
          "chink", "chinks", "ch1nk", "ch!nk",
          "gook", "gooks", "spic", "spics", "spick", "spicks",
          "beaner", "beaners", "wetback", "wetbacks", "wet back", "wet backs",
          "raghead", "ragheads", "towelhead", "towelheads", "ching chong", "chingchong"
        ]
      },
      {
        id: "builtin-anti-lgbtq-slurs",
        severity: 4,
        tags: ["hate", "anti-lgbtq"],
        match: ["faggot", "faggots", "f4ggot", "f4ggots"]
      },
      {
        id: "builtin-ambiguous-slur-abbreviations",
        severity: 3,
        tags: ["hate", "anti-lgbtq", "context-sensitive"],
        match: ["fag", "fags", "f4g", "f4gs"]
      }
    ];

    let BADGES = {};
    const BADGE_IMAGE_FILES = {
      "Burger": "burger.png",
      "Artist": "artist.png",
      "Gamer": "gamer.png",
      "Elite": "elite.png",
      "OG": "og.png",
      "YouTuber": "youtube.png",
      "Pet": "paw.png",
      "Junior Moderator": "junior-moderator.png",
      "Thanksgiving": "thanksgiving.png",
      "Golden Turkey": "golden-turkey-badge.png",
      "Golden Santa": "golden-santa-badge.png",
      "Chill": "chill.png",
      "Halloween": "halloween.png",
      "Christmas": "christmas.png",
      "Prodigy": "prodigy.png",
      "Asian Badge": "Asian.png"
    };
    const BADGE_IMAGE_VERSION = "20261123-golden-turkey-badge-v1";
    function badgeAssetUrl(name) {
      const file = BADGE_IMAGE_FILES[name];
      if (!file) return null;
      return "https://raw.githubusercontent.com/Lordluna67/chirp-code/main/assets/" + encodeURIComponent(file) + "?v=" + BADGE_IMAGE_VERSION;
    }

    function turkeyAssetUrl(key) {
      const item = THANKSGIVING_TURKEYS.find(turkey => turkey.key === key);
      if (!item) return null;
      return "https://raw.githubusercontent.com/Lordluna67/chirp-code/main/assets/" + encodeURIComponent(item.asset) + "?v=" + THANKSGIVING_ASSET_VERSION;
    }

    function setTurkeyImageSource(img, key, onFailure) {
      if (!img) return;
      const item = THANKSGIVING_TURKEYS.find(turkey => turkey.key === key);
      if (!item) {
        if (typeof onFailure === "function") onFailure();
        return;
      }
      let triedCdn = false;
      img.onerror = () => {
        if (!triedCdn) {
          triedCdn = true;
          img.src = "https://cdn.jsdelivr.net/gh/Lordluna67/chirp-code@main/assets/" + encodeURIComponent(item.asset) + "?v=" + THANKSGIVING_ASSET_VERSION;
          return;
        }
        img.onerror = null;
        if (typeof onFailure === "function") onFailure();
      };
      img.src = turkeyAssetUrl(key);
    }

    function christmasAssetUrl(key) {
      const item = CHRISTMAS_COLLECTIBLES.find(collectible => collectible.key === key);
      if (!item) return null;
      return "https://raw.githubusercontent.com/Lordluna67/chirp-code/main/assets/" + encodeURIComponent(item.asset) + "?v=" + CHRISTMAS_ASSET_VERSION;
    }

    function setChristmasImageSource(img, key, onFailure) {
      if (!img) return;
      const item = CHRISTMAS_COLLECTIBLES.find(collectible => collectible.key === key);
      if (!item) {
        if (typeof onFailure === "function") onFailure();
        return;
      }
      let triedCdn = false;
      img.onerror = () => {
        if (!triedCdn) {
          triedCdn = true;
          img.src = "https://cdn.jsdelivr.net/gh/Lordluna67/chirp-code@main/assets/" + encodeURIComponent(item.asset) + "?v=" + CHRISTMAS_ASSET_VERSION;
          return;
        }
        img.onerror = null;
        if (typeof onFailure === "function") onFailure();
      };
      img.src = christmasAssetUrl(key);
    }

    const DEFAULT_BADGES = {
      "OG": { label: "OG", color: "#2787f5", icon: "star" },
      "Burger": { label: "Burger", color: "#f3a43b", icon: "star" },
      "Artist": { label: "Artist", color: "#b985ff", icon: "star" },
      "Gamer": { label: "Gamer", color: "#35a8ff", icon: "star" },
      "Moderator": { label: "Moderator", color: "#55b9ef", icon: "shield" },
      "Admin": { label: "Admin", color: "#ffcc33", icon: "crown" },
      "Junior Moderator": { label: "J Moderator", color: "#67d7a4", icon: "shield-small" },
      "Developer": { label: "Developer", color: "#c59cff", icon: "code" },
      "Verified": { label: "Verified", color: "#37c5a0", icon: "verified" },
      "Verified Bot": { label: "Verified Bot", color: "#89929e", icon: "verified-bot" },
      "Elite": { label: "Elite", color: "#ff6bff", icon: "star" },
      "YouTuber": { label: "YouTuber", color: "#ff0033", icon: "star" },
      "Pet": { label: "Pet", color: "#56cfc8", icon: "star" },
      "Thanksgiving": { label: "Thanksgiving", color: "#f39a32", icon: "star", description: "Thanksgiving badge." },
      "Golden Turkey": { label: "Golden Turkey", color: "#f5c542", icon: "star", description: "Golden Turkey badge." },
      "Golden Santa": { label: "Golden Santa", color: "#f5c542", icon: "star", description: "Golden Santa badge." },
      "Chill": { label: "Chill", color: "#f6c640", icon: "star", description: "Chill Badge" },
      "Halloween": { label: "Halloween", color: "#f58220", icon: "star", description: "Halloween Badge" },
      "Christmas": { label: "Christmas", color: "#25a64b", icon: "star", description: "Christmas badge." },
      "Prodigy": { label: "Prodigy", color: "#f2b323", icon: "star", description: "Prodigy Badge" },
      "Asian Badge": { label: "Asian Badge", color: "#c99a4a", icon: "star", description: "ASIAN BADGE" }
    };

    const HALLOWEEN_COIN_SLOTS = ['coin01', 'coin02', 'coin03', 'coin04', 'coin05', 'coin06', 'coin07', 'coin08', 'coin09', 'coin10'];
    const tabLogin = document.getElementById("tab-login");
    const tabSignup = document.getElementById("tab-signup");
    const loginView = document.getElementById("login-view");
    const signupView = document.getElementById("signup-view");
    const authView = document.getElementById("auth-view");
    const chatView = document.getElementById("chat-view");
    const userInfo = document.getElementById("user-info");
    const sidebarAccountName = document.getElementById("sidebar-account-name");
    const sidebarAccountBadges = document.getElementById("sidebar-account-badges");
    const messagesDiv = document.getElementById("messages");
    const userList = document.getElementById("user-list");
    const moderationPanel = document.getElementById("moderation-panel");
    const profilePanel = document.getElementById("profile-panel");
    const messageForm = document.getElementById("message-form");

    function show(mode) {
      const login = mode === "login";
      loginView.classList.toggle("hidden", !login);
      signupView.classList.toggle("hidden", login);
      tabLogin.classList.toggle("active", login);
      tabSignup.classList.toggle("active", !login);
      document.title = login ? "Chat — Log in" : "Chat — Sign up";
    }
    tabLogin.addEventListener("click", () => show("login"));
    tabSignup.addEventListener("click", () => show("signup"));

    function setMessage(id, text) {
      const el = document.getElementById(id);
      el.textContent = text;
      el.style.whiteSpace = "pre-line";
      el.classList.add("show");
    }
    function clearMessages(prefix) {
      document.getElementById(prefix + "-error").classList.remove("show");
      document.getElementById(prefix + "-success").classList.remove("show");
    }

    function usernameToEmail(username) {
      return username.trim().toLowerCase() + "@chatroom.local";
    }

    document.getElementById("login-form").addEventListener("submit", async (event) => {
      event.preventDefault();
      clearMessages("login");
      const data = new FormData(event.currentTarget);
      const username = String(data.get("username") || "").trim();
      const password = String(data.get("password") || "");
      if (username.length < 3) { setMessage("login-error", "Username needs at least 3 characters."); return; }
      if (password.length < 8) { setMessage("login-error", "Password needs at least 8 characters."); return; }
      try {
        await auth.signInWithEmailAndPassword(usernameToEmail(username), password);
      } catch (err) {
        setMessage("login-error", err.message || "Login failed.");
      }
    });

    document.getElementById("signup-form").addEventListener("submit", async (event) => {
      event.preventDefault();
      clearMessages("signup");
      const data = new FormData(event.currentTarget);
      const name = String(data.get("name") || "").trim();
      const username = String(data.get("username") || "").trim();
      const password = String(data.get("password") || "");
      const confirm = String(data.get("confirm") || "");
      if (name.length < 2) { setMessage("signup-error", "Enter a display name."); return; }
      if (!/^[a-zA-Z0-9_]{3,16}$/.test(username)) { setMessage("signup-error", "Username: 3–16 letters, numbers, or underscores."); return; }
      if (password.length < 8) { setMessage("signup-error", "Password needs at least 8 characters."); return; }
      if (password !== confirm) { setMessage("signup-error", "Passwords do not match."); return; }
      try {
        const cred = await auth.createUserWithEmailAndPassword(usernameToEmail(username), password);
        await cred.user.updateProfile({ displayName: name });
        const claim = await claimDevice(cred.user.uid);
        if (!claim.ok) {
          await db.ref("users/" + cred.user.uid + "/banned").set(true);
          await auth.signOut();
          setMessage("signup-error", claim.reason + " You cannot make another account on this device.");
          return;
        }
        setMessage("signup-success", "Account created! You can log in now.");
        show("login");
      } catch (err) {
        setMessage("signup-error", err.message || "Signup failed.");
      }
    });

    document.getElementById("forgot").addEventListener("click", (event) => {
      event.preventDefault();
      clearMessages("login");
      setMessage("login-error", "Password reset is not set up.");
    });

    function normalizeFilterText(value) {
      return String(value == null ? "" : value)
        .normalize("NFKC")
        .toLowerCase()
        .replace(/[\u200B-\u200F\uFEFF\u2060]/g, "");
    }

    function numericKeySort(keys) {
      return keys.sort((a, b) => {
        const an = Number(a), bn = Number(b);
        const aNumeric = a.trim() !== "" && Number.isFinite(an);
        const bNumeric = b.trim() !== "" && Number.isFinite(bn);
        if (aNumeric && bNumeric) return an - bn;
        if (aNumeric) return -1;
        if (bNumeric) return 1;
        return String(a).localeCompare(String(b));
      });
    }

    function filterArray(value) {
      if (Array.isArray(value)) return value;
      if (typeof value === "string") return value.split("|");
      if (value && typeof value === "object") {
        return numericKeySort(Object.keys(value)).map(key => value[key]);
      }
      return [];
    }

    function filterGlobSource(pattern) {
      const chars = [...normalizeFilterText(pattern).trim()];
      let source = "";
      for (let i = 0; i < chars.length; i++) {
        const ch = chars[i];
        if (ch === "*") {
          source += "[^\\s]*";
        } else if (/\s/u.test(ch)) {
          while (i + 1 < chars.length && /\s/u.test(chars[i + 1])) i++;
          source += "\\s+";
        } else {
          source += ch.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        }
      }
      return source;
    }

    function compileFilterGlob(pattern, anchored = false) {
      const source = filterGlobSource(pattern);
      if (!source) return null;
      try {
        return new RegExp((anchored ? "^" : "") + source + (anchored ? "$" : ""), anchored ? "iu" : "giu");
      } catch (err) {
        console.warn("Skipping invalid profanity filter pattern", pattern, err);
        return null;
      }
    }

    function compileObfuscatedFilterGlob(pattern) {
      const compact = [...normalizeFilterText(pattern).replace(/[^\p{L}\p{N}*]/gu, "")];
      if (!compact.length) return null;
      let source = "";
      for (let i = 0; i < compact.length; i++) {
        const ch = compact[i];
        if (ch === "*") source += "[^\\p{L}\\p{N}]*";
        else source += ch.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        if (i < compact.length - 1 && ch !== "*" && compact[i + 1] !== "*") {
          source += "[^\\p{L}\\p{N}]*";
        }
      }
      try {
        return new RegExp(source, "giu");
      } catch (err) {
        console.warn("Skipping invalid obfuscated profanity pattern", pattern, err);
        return null;
      }
    }
    function normalizeProfanityFilter(raw) {
      let entries = [];
      if (Array.isArray(raw)) {
        entries = raw;
      } else if (raw && typeof raw === "object") {
        if (raw.match || raw.word || raw.term || raw.id) entries = [raw];
        else entries = numericKeySort(Object.keys(raw)).map(key => raw[key]);
      } else if (typeof raw === "string") {
        entries = raw.split("|");
      }

      const hasServerFilterEntries = entries.some(entry =>
        entry && typeof entry === "object" && !Array.isArray(entry) &&
        (entry.match || entry.word || entry.term || entry.id)
      );
      if (hasServerFilterEntries) {
        entries = [...BUILTIN_HATE_FILTER_ENTRIES, ...entries];
      }

      const normalized = [];
      for (const entry of entries) {
        if (!entry || typeof entry !== "object" || Array.isArray(entry)) continue;
        const id = String(entry.id || "");
        const matchValue = entry.match || entry.word || entry.term || entry.id || "";
        const matches = filterArray(matchValue)
          .map(pattern => String(pattern || "").trim())
          .filter(Boolean)
          .map(pattern => ({
            pattern,
            regex: compileFilterGlob(pattern, false),
            obfuscatedRegex: compileObfuscatedFilterGlob(pattern)
          }))
          .filter(item => item.regex || item.obfuscatedRegex);
        const exceptions = filterArray(entry.exceptions)
          .flatMap(item => String(item || "").split("|"))
          .map(pattern => pattern.trim())
          .filter(Boolean);
        const compiledExceptions = exceptions
          .map(pattern => ({ pattern, regex: compileFilterGlob(pattern, true) }))
          .filter(item => item.regex);
        if (!matches.length) continue;

        const severityNumber = Number(entry.severity);
        normalized.push({
          id,
          severity: Number.isFinite(severityNumber) ? Math.max(1, Math.min(5, severityNumber)) : 1,
          tags: filterArray(entry.tags).map(tag => String(tag || "").trim().toLowerCase()).filter(Boolean),
          matches,
          exceptions,
          compiledExceptions
        });
      }
      return normalized;
    }

    function isFilterWordChar(char) {
      return !!char && /[\p{L}\p{N}_'’\-]/u.test(char);
    }

    function profanityMatchContext(text, start, end) {
      let rangeStart = start;
      let rangeEnd = end;
      while (rangeStart > 0 && isFilterWordChar(text[rangeStart - 1])) rangeStart--;
      while (rangeEnd < text.length && isFilterWordChar(text[rangeEnd])) rangeEnd++;
      const candidate = text.slice(rangeStart, rangeEnd).trim();
      const before = text.slice(0, rangeStart).trimEnd();
      const after = text.slice(rangeEnd).trimStart();
      const previousWord = (before.match(/[\p{L}\p{N}_'’\-]+$/u) || [""])[0];
      const nextWord = (after.match(/^[\p{L}\p{N}_'’\-]+/u) || [""])[0];
      return {
        candidate,
        embedded: isFilterWordChar(text[start - 1]) || isFilterWordChar(text[end]),
        exceptionCandidates: [
          candidate,
          previousWord ? previousWord + " " + candidate : "",
          nextWord ? candidate + " " + nextWord : "",
          previousWord && nextWord ? previousWord + " " + candidate + " " + nextWord : ""
        ].filter(Boolean)
      };
    }
    function containsSwear(text) {
      const normalizedText = normalizeFilterText(text);
      if (!normalizedText || !SWEAR_FILTER_RULES.length) return null;

      for (const rule of SWEAR_FILTER_RULES) {
        for (const item of rule.matches) {
          for (const regex of [item.regex, item.obfuscatedRegex].filter(Boolean)) {
            regex.lastIndex = 0;
            let match;
            while ((match = regex.exec(normalizedText)) !== null) {
              const start = match.index;
              const end = start + match[0].length;
              const context = profanityMatchContext(normalizedText, start, end);
              const excepted = rule.compiledExceptions.some(exception =>
                context.exceptionCandidates.some(candidate => exception.regex.test(candidate))
              );
              if (excepted) continue;
              if (context.embedded && rule.exceptions.length === 0) continue;
              return { id: rule.id, severity: rule.severity, tags: rule.tags, matchedText: match[0] };
            }
          }
        }
      }
      return null;
    }

    async function loadServerConfig() {
      try {
        const badgeSnap = await db.ref("config/badges").once("value");
        const badges = badgeSnap.val();
        BADGES = { ...DEFAULT_BADGES };
        if (badges && typeof badges === "object" && !Array.isArray(badges)) {
          Object.entries(badges).forEach(([name, definition]) => {
            if (!definition || typeof definition !== "object" || Array.isArray(definition)) return;
            BADGES[name] = { ...(BADGES[name] || {}), ...definition };
          });
        }
        ["Thanksgiving", "Golden Turkey", "Chill", "Halloween", "Christmas", "Prodigy"].forEach(name => {
          BADGES[name] = { ...(BADGES[name] || DEFAULT_BADGES[name]), description: DEFAULT_BADGES[name].description };
        });
      } catch (err) {
        console.warn("Could not load badges", err);
        BADGES = { ...DEFAULT_BADGES };
      }

      try {
        const filterSnap = await db.ref("config/filter").once("value");
        SWEAR_FILTER_RULES = normalizeProfanityFilter(filterSnap.val());
        profanityFilterLoaded = SWEAR_FILTER_RULES.length > 0;
        if (!profanityFilterLoaded) {
          console.error("Firebase config/filter was read, but no valid filter rules were found.");
        } else {
          console.info("Loaded profanity filter rules from Firebase config/filter:", SWEAR_FILTER_RULES.length);
        }
      } catch (err) {
        profanityFilterLoaded = false;
        SWEAR_FILTER_RULES = [];
        console.error("Could not read the profanity filter at config/filter. Check Firebase read permissions.", err);
      }
    }

    function getDeviceId() {
      const key = "chat-device-id";
      let id = localStorage.getItem(key);
      if (!id) {
        id = "dev_" + Math.random().toString(36).slice(2) + Date.now().toString(36);
        localStorage.setItem(key, id);
      }
      return id;
    }

    async function claimDevice(uid) {
      const deviceId = getDeviceId();
      const bannedSnap = await db.ref("bannedDevices/" + deviceId).once("value");
      if (bannedSnap.val() === true) {
        return { ok: false, reason: "This device is banned." };
      }
      const deviceRef = db.ref("devices/" + deviceId);
      const existing = await deviceRef.once("value");
      if (existing.exists() && existing.val() !== uid) {
        return { ok: false, reason: "This device already has an account." };
      }
      await deviceRef.set(uid);
      await db.ref("users/" + uid + "/deviceId").set(deviceId);
      return { ok: true };
    }

    function displayNameFromUser(u, uid) {
      const record = u && typeof u === "object" ? u : {};
      const candidates = [record.name, record.username, record.displayName];
      for (const value of candidates) {
        const text = String(value || "").trim();
        if (!text || text.includes("{") || text.includes("$") || text === "undefined") continue;
        return text;
      }
      return "User " + String(uid || "").slice(0, 6);
    }

    async function checkIfAdmin(uid) {
      const snap = await db.ref("admins/" + uid).once("value");
      return snap.exists() && snap.val() === true;
    }

    async function checkIfModerator(uid) {
      const snap = await db.ref("moderators/" + uid).once("value");
      return snap.exists() && snap.val() === true;
    }

    async function checkIfJuniorModerator(uid) {
      try {
        const snap = await db.ref("userBadges/" + uid + "/Junior Moderator").once("value");
        return snap.val() === true;
      } catch (err) {
        console.warn("Could not check Junior Moderator status:", err);
        return false;
      }
    }

    async function checkIfBanned(uid) {
      const snap = await db.ref("users/" + uid).once("value");
      const profile = snap.val() || {};
      return {
        banned: profile.banned === true,
        reason: String(profile.banReason || "No reason was recorded. Contact a Chirp administrator if you believe this is a mistake."),
        bannedAt: Number(profile.bannedAt || 0),
        bannedBy: String(profile.bannedBy || "Chirp moderation")
      };
    }

    function formatBanNotice(record) {
      const reason = record && record.reason ? record.reason : "No reason was recorded. Contact a Chirp administrator if you believe this is a mistake.";
      return "Your Chirp account is banned.\nReason: " + reason;
    }

    function stopBanStatusListener() {
      if (banStatusRef && banStatusHandler) banStatusRef.off("value", banStatusHandler);
      banStatusRef = null;
      banStatusHandler = null;
    }

    function stopHalloweenEventWatcher() {
      if (halloweenEventRef && halloweenEventHandler) halloweenEventRef.off("value", halloweenEventHandler);
      halloweenEventRef = null;
      halloweenEventHandler = null;
      halloweenEventEnabled = false;
    }

    function stopThanksgivingEventWatcher() {
      if (thanksgivingEventRef && thanksgivingEventHandler) thanksgivingEventRef.off("value", thanksgivingEventHandler);
      thanksgivingEventRef = null;
      thanksgivingEventHandler = null;
      thanksgivingEventEnabled = false;
    }

    function stopChristmasEventWatcher() {
      if (christmasEventRef && christmasEventHandler) christmasEventRef.off("value", christmasEventHandler);
      christmasEventRef = null;
      christmasEventHandler = null;
      christmasEventEnabled = false;
    }

    function badgeImageData(name, skipCustomImage = false) {
      const b = BADGES[name] || DEFAULT_BADGES[name] || { label: name, color: "#888", icon: "star" };
      const customImage = skipCustomImage ? null : badgeAssetUrl(name);
      if (customImage) return customImage;
      if (name === "OG") {
        const ogSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="20" viewBox="0 0 32 20"><rect x=".5" y=".5" width="31" height="19" rx="5" fill="#2787f5" stroke="#66b0ff"/><text x="16" y="14" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="11" font-weight="700" fill="#fff">OG</text></svg>';
        return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(ogSvg);
      }
      if (name === "Verified" || name === "Verified Bot") {
        const bg = name === "Verified" ? '<defs><linearGradient id="g" x1="0" y1="1" x2="1" y2="0"><stop offset="0%" stop-color="#21c55d"/><stop offset="100%" stop-color="#168bff"/></linearGradient></defs><rect x="1.5" y="1.5" width="21" height="21" rx="7" fill="url(#g)"/>' : '<rect x="1.5" y="1.5" width="21" height="21" rx="7" fill="#808a98"/>';
        const checkSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">${bg}<path d="m6.5 12.2 3.4 3.4 7.7-7.8" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
        return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(checkSvg);
      }
      const paths = {
        star: '<path d="M12 2.2l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17l-5.8 3.1 1.1-6.5L2.6 9l6.5-.9z"/>',
        shield: '<path d="M12 2 20 5v6c0 5-3.4 8.7-8 11-4.6-2.3-8-6-8-11V5z"/><path d="m8 12 2.5 2.5L16 9" fill="none" stroke="#151515" stroke-width="2"/>',
        crown: '<path d="M3 7l4.5 4L12 4l4.5 7L21 7l-2 12H5z"/><circle cx="3" cy="6" r="2"/><circle cx="12" cy="3" r="2"/><circle cx="21" cy="6" r="2"/>',
        "shield-small": '<path d="M12 2 20 5v6c0 5-3.4 8.7-8 11-4.6-2.3-8-6-8-11V5z"/><path d="M8 12h8" fill="none" stroke="#151515" stroke-width="2"/>',
        code: '<path d="m8.5 7-5 5 5 5M15.5 7l5 5-5 5M14 4l-4 16" fill="none" stroke="COLOR" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'
      };
      const icon = paths[b.icon].replaceAll("COLOR", b.color);
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><g transform="translate(1 1) scale(0.92)" fill="${b.color}">${icon}</g></svg>`;
      return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
    }

    function applyUsernameColor(el, uid, data) {
      if (!el || !uid) return;
      const userData = data || usersCache[uid] || {};
      const color = userData.usernameColor;
      const isAdmin = adminRoleCache[uid] === true;
      const rainbow = isAdmin && userData.usernameRainbow === true;
      const gradientEnabled = userData.usernameGradientEnabled === true && usernameOGBadgeCache[uid] === true;
      el.dataset.chirpUsernameUid = uid;
      el.classList.toggle("chirp-og-gradient-username", gradientEnabled);
      el.classList.toggle("chirp-rainbow-username", rainbow && !gradientEnabled);
      el.classList.toggle("chirp-elite-glow", isAdmin && userData.usernameGlow === true);
      if (gradientEnabled) {
        const savedColors = userData.usernameGradientColors;
        const defaults = ["#ff5b75", "#a855f7", "#38bdf8"];
        const colors = defaults.map((fallback, index) => {
          const candidate = Array.isArray(savedColors) ? savedColors[index] : (savedColors && savedColors[index]);
          return typeof candidate === "string" && /^#[0-9a-fA-F]{6}$/.test(candidate) ? candidate : fallback;
        });
        el.style.setProperty("background-image", "linear-gradient(90deg, " + colors[0] + " 0%, " + colors[1] + " 50%, " + colors[2] + " 100%)", "important");
        el.style.setProperty("background-clip", "text", "important");
        el.style.setProperty("-webkit-background-clip", "text", "important");
        el.style.setProperty("color", "transparent", "important");
        el.style.setProperty("-webkit-text-fill-color", "transparent", "important");
        el.style.removeProperty("background-size");
        el.style.removeProperty("background-position");
        el.style.removeProperty("background-repeat");
      } else {
        el.style.removeProperty("background-image");
        el.style.removeProperty("background-clip");
        el.style.removeProperty("-webkit-background-clip");
        el.style.removeProperty("-webkit-text-fill-color");
        if (rainbow) {
          el.style.removeProperty("color");
        } else if (color && /^#[0-9a-fA-F]{6}$/.test(color)) {
          el.classList.remove("elite-rainbow");
          el.style.setProperty("color", color, "important");
        } else {
          el.style.removeProperty("color");
        }
      }
    }

    function refreshUsernameColorForUid(uid) {
      if (!uid) return;
      document.querySelectorAll("[data-chirp-username-uid]").forEach(el => {
        if (el.dataset.chirpUsernameUid === uid) applyUsernameColor(el, uid, usersCache[uid]);
      });
    }

    async function hasAdminElitePerks(uid) {
      if (!uid) return false;
      if (typeof adminRoleCache[uid] === "boolean") return adminRoleCache[uid];
      try {
        const snap = await db.ref("admins/" + uid).once("value");
        adminRoleCache[uid] = snap.val() === true;
        return adminRoleCache[uid];
      } catch (e) {
        adminRoleCache[uid] = false;
        return false;
      }
    }

    async function getUserBadges(uid, isAdmin, isMod) {
      const names = [];
      let admin = !!isAdmin;
      let mod = !!isMod;
      try {
        const [adminSnap, modSnap] = await Promise.all([
          db.ref("admins/" + uid).once("value"),
          db.ref("moderators/" + uid).once("value")
        ]);
        if (adminSnap.val() === true) admin = true;
        if (modSnap.val() === true) mod = true;
      } catch (err) {
        console.warn("Could not read role for badges", uid, err);
      }
      if (admin) names.push("Admin");
      else if (mod) names.push("Moderator");

      try {
        const snap = await db.ref("userBadges/" + uid).once("value");
        const saved = snap.val() || {};
        const known = new Set([...Object.keys(BADGES), ...Object.keys(DEFAULT_BADGES), ...Object.keys(saved)]);
        known.forEach(name => {
          if (name === "Beta Tester") return;
          const value = saved[name];
          const hasBadge = value === true || value === "true" || value === 1;
          if (hasBadge && !names.includes(name)) names.push(name);
        });
      } catch (err) {
        console.warn("Could not read assigned badges for user", uid, err);
      }
      usernameOGBadgeCache[uid] = names.includes("OG");
      refreshUsernameColorForUid(uid);
      return names;
    }

    async function appendBadges(container, uid, isAdmin, isMod) {
      if (!uid) return [];
      const names = await getUserBadges(uid, isAdmin, isMod);
      if (!names.length) return names;

      const list = document.createElement("span");
      list.className = "badge-list";
      list.setAttribute("aria-label", "User badges");
      names.forEach(name => {
        const badge = BADGES[name] || DEFAULT_BADGES[name] || { label: name, color: "#888", icon: "star" };
        const icon = document.createElement("span");
        icon.className = "badge-icon" + (name === "OG" ? " badge-og" : "");
        const badgeHelp = String(badge.description || "").trim();
        icon.dataset.tooltip = badgeHelp ? badge.label + " — " + badgeHelp : badge.label;
        icon.title = badgeHelp ? badge.label + "\n" + badgeHelp : badge.label;
        icon.setAttribute("role", "img");
        icon.setAttribute("aria-label", badge.label + " badge");
        icon.tabIndex = 0;
        const img = document.createElement("img");
        img.className = "chat-badge";
        setBadgeImageSource(img, name, false);
        img.alt = "";
        img.setAttribute("aria-hidden", "true");
        icon.appendChild(img);
        list.appendChild(icon);
      });
      if (list.childElementCount) container.appendChild(list);
      return names;
    }

    function badgeSymbolImageData(name, skipCustomImage = false) {
      const customImage = skipCustomImage ? null : badgeAssetUrl(name);
      if (customImage) return customImage;
      const badge = BADGES[name] || DEFAULT_BADGES[name] || { label: name, color: "#8b95a5", icon: "star" };
      const color = typeof badge.color === "string" && /^#[0-9a-fA-F]{6}$/.test(badge.color) ? badge.color : "#8b95a5";
      const iconName = String(badge.icon || "star");
      if (name === "Verified" || name === "Verified Bot" || iconName === "verified" || iconName === "verified-bot") {
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="6" fill="${color}"/><path d="m6.5 12.2 3.4 3.4 7.7-7.8" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
        return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
      }
      const paths = {
        star: '<path d="M12 2.2l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17l-5.8 3.1 1.1-6.5L2.6 9l6.5-.9z"/>',
        shield: '<path d="M12 2 20 5v6c0 5-3.4 8.7-8 11-4.6-2.3-8-6-8-11V5z"/><path d="m8 12 2.5 2.5L16 9" fill="none" stroke="#151515" stroke-width="2"/>',
        crown: '<path d="M3 7l4.5 4L12 4l4.5 7L21 7l-2 12H5z"/><circle cx="3" cy="6" r="2"/><circle cx="12" cy="3" r="2"/><circle cx="21" cy="6" r="2"/>',
        "shield-small": '<path d="M12 2 20 5v6c0 5-3.4 8.7-8 11-4.6-2.3-8-6-8-11V5z"/><path d="M8 12h8" fill="none" stroke="#151515" stroke-width="2"/>',
        code: '<path d="m8.5 7-5 5 5 5M15.5 7l5 5-5 5M14 4l-4 16" fill="none" stroke="COLOR" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'
      };
      const selectedPath = paths[iconName] || paths.star;
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24"><g fill="${color}">${selectedPath.replaceAll("COLOR", color)}</g></svg>`;
      return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
    }

    function setBadgeImageSource(img, name, symbolOnly = false) {
      if (!img) return;
      const customUrl = badgeAssetUrl(name);
      const file = BADGE_IMAGE_FILES[name];
      const fallbackData = () => symbolOnly ? badgeSymbolImageData(name, true) : badgeImageData(name, true);
      if (!customUrl || !file) {
        img.src = fallbackData();
        return;
      }
      let triedCdn = false;
      img.onerror = () => {
        if (!triedCdn) {
          triedCdn = true;
          img.src = "https://cdn.jsdelivr.net/gh/Lordluna67/chirp-code@main/assets/" + encodeURIComponent(file) + "?v=" + BADGE_IMAGE_VERSION;
          return;
        }
        img.onerror = null;
        img.src = fallbackData();
      };
      img.src = customUrl;
    }

    function renderProfileAvatarContent(avatar, displayName, badgeName) {
      if (!avatar) return;
      avatar.replaceChildren();
      avatar.classList.toggle("profile-avatar-has-symbol", !!badgeName);
      if (badgeName === "Golden Turkey" || badgeName === "Golden Santa") {
        const isGoldenSanta = badgeName === "Golden Santa";
        const image = document.createElement("img");
        image.alt = badgeName;
        image.style.cssText = "display:block;width:100%;height:100%;padding:5px;object-fit:contain;pointer-events:none;";
        const imageFallback = () => {
          image.remove();
          avatar.textContent = isGoldenSanta ? "🎅" : "🦃";
        };
        if (isGoldenSanta) setChristmasImageSource(image, "golden", imageFallback);
        else setTurkeyImageSource(image, "golden", imageFallback);
        avatar.appendChild(image);
        avatar.title = badgeName + " profile picture";
        avatar.setAttribute("aria-label", badgeName + " profile picture");
      } else if (badgeName) {
        const symbol = document.createElement("img");
        setBadgeImageSource(symbol, badgeName, true);
        symbol.alt = "";
        symbol.setAttribute("aria-hidden", "true");
        symbol.style.cssText = "display:block;width:48px;height:48px;max-width:72%;max-height:72%;object-fit:contain;pointer-events:none;";
        avatar.appendChild(symbol);
        const badge = BADGES[badgeName] || DEFAULT_BADGES[badgeName] || { label: badgeName };
        avatar.title = "Featured badge symbol: " + badge.label;
        avatar.setAttribute("aria-label", "Profile avatar showing the " + badge.label + " badge symbol");
      } else {
        avatar.textContent = String(displayName || "U").trim().split(/\s+/).slice(0, 2).map(part => part.charAt(0)).join("").toUpperCase() || "U";
        avatar.title = avatar.dataset.editable === "true" ? "Click to choose a badge symbol for your profile" : "Profile avatar";
        avatar.setAttribute("aria-label", avatar.textContent + " profile avatar");
      }
    }

    async function openProfileBadgePicker(uid, avatar, displayName, currentSelection, onChosen) {
      if (!auth.currentUser || auth.currentUser.uid !== uid) return;
      document.getElementById("profile-badge-picker")?.remove();
      const overlay = document.createElement("div");
      overlay.id = "profile-badge-picker";
      overlay.style.cssText = "position:fixed;inset:0;z-index:10020;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(0,0,0,.76);";
      const modal = document.createElement("div");
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.setAttribute("aria-labelledby", "profile-badge-picker-title");
      modal.style.cssText = "width:min(480px,100%);max-height:85vh;overflow:auto;padding:20px;background:#14171d;border:1px solid #303743;border-radius:12px;box-shadow:0 14px 55px rgba(0,0,0,.55);color:#eee;";
      const heading = document.createElement("h3");
      heading.id = "profile-badge-picker-title";
      heading.textContent = "Choose your profile symbol";
      heading.style.cssText = "margin:0 0 7px;font-size:18px;";
      const hint = document.createElement("p");
      hint.textContent = "Choose a symbol from a badge you own. Everyone who views your profile will see it in your circle.";
      hint.style.cssText = "margin:0 0 14px;color:#aab1bc;font-size:13px;line-height:1.5;";
      const grid = document.createElement("div");
      grid.style.cssText = "display:grid;grid-template-columns:repeat(auto-fill,minmax(125px,1fr));gap:9px;";
      const status = document.createElement("p");
      status.setAttribute("aria-live", "polite");
      status.style.cssText = "min-height:17px;margin:12px 0 0;color:#a2f56a;font-size:12px;overflow-wrap:anywhere;";
      const footer = document.createElement("div");
      footer.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;";
      const close = document.createElement("button");
      close.type = "button";
      close.textContent = "Close";
      close.style.cssText = "border:1px solid #424956;border-radius:6px;padding:9px 12px;background:#242a33;color:#eee;cursor:pointer;";
      close.addEventListener("click", () => overlay.remove());
      footer.appendChild(close);
      modal.append(heading, hint, grid, status, footer);
      overlay.appendChild(modal);
      overlay.addEventListener("click", event => { if (event.target === overlay) overlay.remove(); });
      document.addEventListener("keydown", function escPicker(event) {
        if (event.key === "Escape" && overlay.isConnected) { overlay.remove(); document.removeEventListener("keydown", escPicker); }
        if (!overlay.isConnected) document.removeEventListener("keydown", escPicker);
      });
      document.body.appendChild(overlay);
      status.textContent = "Loading your badges…";
      try {
        const ownedBadges = await getUserBadges(uid, await checkIfAdmin(uid), await checkIfModerator(uid));
        if (!overlay.isConnected) return;
        grid.replaceChildren();
        status.textContent = ownedBadges.length ? "" : "You don't have any badges yet. You can still use your initials.";
        const makeChoice = (badgeName, label, noSymbol = false) => {
          const button = document.createElement("button");
          button.type = "button";
          button.style.cssText = "display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;min-height:96px;padding:10px 8px;border:1px solid " + ((badgeName || "") === (currentSelection || "") ? "#8bd450" : "#303743") + ";border-radius:8px;background:#0c0e12;color:#eef1f5;font:inherit;cursor:pointer;";
          if (noSymbol) {
            const initials = document.createElement("span");
            initials.textContent = String(displayName || "U").trim().split(/\s+/).slice(0, 2).map(part => part.charAt(0)).join("").toUpperCase() || "U";
            initials.style.cssText = "display:flex;align-items:center;justify-content:center;width:38px;height:38px;border-radius:50%;background:#242a33;color:#d9e4d2;font-size:15px;font-weight:800;";
            button.appendChild(initials);
          } else {
            const preview = document.createElement("span");
            preview.style.cssText = "display:flex;align-items:center;justify-content:center;width:42px;height:42px;border-radius:50%;background:#242a33;border:2px solid #343c48;";
            const img = document.createElement("img");
            setBadgeImageSource(img, badgeName, true);
            img.alt = "";
            img.style.cssText = "width:26px;height:26px;object-fit:contain;";
            preview.appendChild(img);
            button.appendChild(preview);
          }
          const text = document.createElement("span");
          text.textContent = label;
          text.style.cssText = "font-size:12px;font-weight:700;text-align:center;";
          button.appendChild(text);
          button.addEventListener("mouseenter", () => { if (!button.disabled) button.style.backgroundColor = "#191f28"; });
          button.addEventListener("mouseleave", () => { button.style.backgroundColor = "#0c0e12"; });
          button.addEventListener("click", async () => {
            if (!auth.currentUser || auth.currentUser.uid !== uid) { overlay.remove(); return; }
            button.disabled = true;
            status.style.color = "#aab1bc";
            status.textContent = "Saving…";
            try {
              let verifiedBadge = badgeName || "";
              if (verifiedBadge) {
                const freshOwnedBadges = await getUserBadges(uid, await checkIfAdmin(uid), await checkIfModerator(uid));
                if (!freshOwnedBadges.includes(verifiedBadge)) throw new Error("You no longer own that badge. Reopen the picker and choose another.");
                await db.ref("users/" + uid + "/profileBadgeSymbol").set(verifiedBadge);
              } else {
                await db.ref("users/" + uid + "/profileBadgeSymbol").remove();
              }
              if (typeof onChosen === "function") onChosen(verifiedBadge);
              overlay.remove();
            } catch (err) {
              console.error("Could not save profile badge symbol:", err);
              status.style.color = "#ff8d8d";
              status.textContent = "Couldn't save this choice: " + (err.code || err.message || "unknown error") + ". Check the Firebase rules update.";
              button.disabled = false;
            }
          });
          grid.appendChild(button);
        };
        ownedBadges.forEach(name => {
          const badge = BADGES[name] || DEFAULT_BADGES[name] || { label: name };
          makeChoice(name, badge.label || name, false);
        });
        makeChoice("", "Use initials instead", true);
      } catch (err) {
        console.error("Could not load owned badges for the profile symbol picker:", err);
        status.style.color = "#ff8d8d";
        status.textContent = "Couldn't load your badges. Try again after checking your connection.";
      }
    }

    let sidebarBadgesRef = null;
    async function renderSidebarAccount(user) {
      if (!user || !sidebarAccountName || !sidebarAccountBadges) return;
      const display = user.displayName || (user.email || "").split("@")[0] || "Account";
      await hasAdminElitePerks(user.uid);
      sidebarAccountName.textContent = display;
      sidebarAccountName.classList.toggle("junior-moderator", currentUserIsJuniorModerator && !currentUserIsAdmin);
      sidebarAccountName.classList.remove("elite-rainbow");
      applyUsernameColor(sidebarAccountName, user.uid, usersCache[user.uid]);
      if (userInfo) {
        userInfo.classList.remove("elite-rainbow");
        applyUsernameColor(userInfo, user.uid, usersCache[user.uid]);
      }
      sidebarAccountBadges.replaceChildren();
      await appendBadges(sidebarAccountBadges, user.uid, currentUserIsAdmin, currentUserIsModerator);
    }

    document.getElementById("sidebar-account-name").addEventListener("click", () => {
      if (auth.currentUser) openUserProfile(auth.currentUser.uid, true);
    });

    function watchSidebarBadges(user) {
      if (sidebarBadgesRef) sidebarBadgesRef.off();
      sidebarBadgesRef = null;
      if (!user) {
        if (sidebarAccountName) {
          sidebarAccountName.textContent = "";
          sidebarAccountName.classList.remove("elite-rainbow", "junior-moderator");
        }
        if (userInfo) userInfo.classList.remove("elite-rainbow", "junior-moderator");
        if (sidebarAccountBadges) sidebarAccountBadges.replaceChildren();
        return;
      }
      sidebarBadgesRef = db.ref("userBadges/" + user.uid);
      sidebarBadgesRef.on("value", snapshot => {
        if (auth.currentUser && auth.currentUser.uid === user.uid) {
          const liveBadgeValues = snapshot.val() || {};
          usernameOGBadgeCache[user.uid] = liveBadgeValues.OG === true || liveBadgeValues.OG === "true" || liveBadgeValues.OG === 1;
          currentUserIsJuniorModerator = !!liveBadgeValues["Junior Moderator"];
          if (sidebarAccountName) sidebarAccountName.classList.remove("elite-rainbow");
          if (userInfo) userInfo.classList.remove("elite-rainbow");
          const display = auth.currentUser.displayName || (auth.currentUser.email || "").split("@")[0] || "Account";
          const rank = currentUserIsAdmin ? " (Admin)" : (currentUserIsJuniorModerator ? " (J Moderator)" : (currentUserIsModerator ? " (Mod)" : ""));
          userInfo.textContent = display + rank;
          userInfo.classList.toggle("junior-moderator", currentUserIsJuniorModerator && !currentUserIsAdmin);
          sidebarAccountName.classList.toggle("junior-moderator", currentUserIsJuniorModerator && !currentUserIsAdmin);
          applyUsernameColor(sidebarAccountName, user.uid, usersCache[user.uid]);
          applyUsernameColor(userInfo, user.uid, usersCache[user.uid]);
          refreshUsernameColorForUid(user.uid);
          const canModerate = currentUserIsAdmin || (currentUserIsModerator && !currentUserIsJuniorModerator);
          document.querySelectorAll(".admin-only").forEach(el => el.classList.toggle("hidden", !canModerate));
          if (!canModerate && currentChannel === "moderation") {
            currentChannel = "general";
            document.querySelectorAll(".channel").forEach(el => el.classList.toggle("active", el.dataset.channel === "general"));
            showChatPanel();
            document.getElementById("current-channel").textContent = "# general";
            loadMessages();
          }
        }
        renderSidebarAccount(user).catch(err => console.error("Could not refresh account badges:", err));
      });
    }

    async function readRoleFlag(path) {
      try {
        const snap = await db.ref(path).once("value");
        return snap.val() === true;
      } catch (err) {
        return null;
      }
    }

    const notificationCenter = document.getElementById("notification-center");
    const notificationList = document.getElementById("notification-list");
    const notificationButton = document.getElementById("notifications-btn");
    const notificationCount = document.getElementById("notification-count");

    function notificationStorageKey(uid) { return "chirp_notifications_read_v1_" + uid; }
    function saveNotificationReadState() {
      const uid = auth.currentUser && auth.currentUser.uid;
      if (!uid) return;
      try { localStorage.setItem(notificationStorageKey(uid), JSON.stringify([...notificationReadIds])); } catch (_) {}
    }
    function formatNotificationTime(timestamp) {
      const elapsed = Math.max(0, Date.now() - (Number(timestamp) || Date.now()));
      if (elapsed < 60000) return "Just now";
      if (elapsed < 3600000) return Math.floor(elapsed / 60000) + "m ago";
      if (elapsed < 86400000) return Math.floor(elapsed / 3600000) + "h ago";
      return Math.floor(elapsed / 86400000) + "d ago";
    }
    function addChirpNotification(item) {
      if (!item || !item.id || notificationIds.has(item.id)) return;
      notificationIds.add(item.id);
      notificationItems.unshift({ timestamp: Date.now(), ...item });
      notificationItems = notificationItems.slice(0, 100);
      renderNotificationCenter();
    }
    function renderNotificationCenter() {
      const unread = notificationItems.filter(item => !notificationReadIds.has(item.id)).length;
      notificationCount.textContent = unread > 99 ? "99+" : String(unread);
      notificationCount.classList.toggle("has-count", unread > 0);
      notificationButton.title = unread ? unread + " unread notification" + (unread === 1 ? "" : "s") : "Notifications";
      notificationList.replaceChildren();
      if (!notificationItems.length) {
        const empty = document.createElement("div");
        empty.className = "notification-empty";
        empty.textContent = "You're all caught up.";
        notificationList.appendChild(empty);
        return;
      }
      notificationItems.forEach(item => {
        const unreadItem = !notificationReadIds.has(item.id);
        const button = document.createElement("button");
        button.type = "button";
        button.className = "notification-item" + (unreadItem ? " unread" : "");
        const icon = document.createElement("span");
        icon.className = "notification-icon";
        icon.textContent = item.icon || "🔔";
        const copy = document.createElement("span");
        copy.className = "notification-copy";
        const title = document.createElement("span");
        title.className = "notification-title";
        title.textContent = item.title || "Notification";
        const detail = document.createElement("span");
        detail.className = "notification-detail";
        detail.textContent = item.detail || "";
        const time = document.createElement("span");
        time.className = "notification-time";
        time.textContent = formatNotificationTime(item.timestamp);
        copy.append(title);
        if (item.detail) copy.append(detail);
        copy.append(time);
        button.append(icon, copy);
        if (unreadItem) { const dot = document.createElement("span"); dot.className = "notification-dot"; button.append(dot); }
        button.addEventListener("click", () => {
          notificationReadIds.add(item.id);
          saveNotificationReadState();
          renderNotificationCenter();
          notificationCenter.classList.add("hidden");
          notificationButton.setAttribute("aria-expanded", "false");
          if (item.action === "channel" && item.channel) jumpToChannel(item.channel);
          else if (item.action === "friend-request") jumpToChannel("profile");
        });
        notificationList.appendChild(button);
      });
    }
    function stopNotificationCenter() {
      notificationListeners.forEach(entry => entry.ref.off(entry.event || "value", entry.handler));
      notificationListeners = [];
      notificationItems = [];
      notificationIds = new Set();
      notificationReadIds = new Set();
      notificationInitialBadges = null;
      notificationInitialChannels = null;
      notificationInitialMessages = new Set();
      notificationOwnMessageChannels = {};
      notificationCenter.classList.add("hidden");
      notificationButton.setAttribute("aria-expanded", "false");
      renderNotificationCenter();
    }
    function watchNotification(ref, event, handler) {
      ref.on(event, handler, err => console.warn("Notification listener unavailable:", err));
      notificationListeners.push({ ref, event, handler });
    }
    function startNotificationCenter(uid) {
      stopNotificationCenter();
      if (!uid) return;
      notificationSessionStart = Date.now();
      try {
        const saved = JSON.parse(localStorage.getItem(notificationStorageKey(uid)) || "[]");
        if (Array.isArray(saved)) notificationReadIds = new Set(saved);
      } catch (_) {}
      const requestsRef = db.ref("friendRequests/" + uid);
      watchNotification(requestsRef, "value", snap => {
        const requests = snap.val() || {};
        Object.entries(requests).forEach(([senderUid, request]) => {
          if (!request || request.status !== "pending") return;
          const name = request.fromName || request.fromUsername || "Someone";
          addChirpNotification({ id: "friend-request:" + senderUid, icon: "👥", title: "Friend request", detail: name + " sent you a friend request.", action: "friend-request", timestamp: request.createdAt || Date.now() });
        });
      });
      const badgesRef = db.ref("userBadges/" + uid);
      watchNotification(badgesRef, "value", snap => {
        const next = snap.val() || {};
        if (notificationInitialBadges === null) { notificationInitialBadges = next; return; }
        Object.entries(next).forEach(([badge, enabled]) => {
          if (enabled === true && notificationInitialBadges[badge] !== true) {
            addChirpNotification({ id: "badge:" + badge + ":" + Date.now(), icon: "🏅", title: "New badge awarded", detail: "You received the " + badge + " badge." });
          }
        });
        notificationInitialBadges = next;
      });
      const channelsRef = db.ref("privateChannels");
      watchNotification(channelsRef, "value", snap => {
        const all = snap.val() || {};
        const next = {};
        Object.entries(all).forEach(([channelId, channel]) => {
          if (channel && channel.members && channel.members[uid] === true) next[channelId] = channel;
        });
        if (notificationInitialChannels !== null) {
          Object.entries(next).forEach(([channelId, channel]) => {
            if (!notificationInitialChannels[channelId]) addChirpNotification({ id: "private-channel:" + channelId, icon: "💬", title: "Clan invitation", detail: "You joined #" + (channel.name || "private"), action: "channel", channel: channelId });
          });
        }
        notificationInitialChannels = next;
      });
      const channelIds = new Set(PUBLIC_CHANNELS);
      Object.keys(privateChannels).forEach(id => channelIds.add(id));
      channelIds.forEach(channelId => {
        const ref = db.ref("messages/" + channelId).limitToLast(60);
        const handler = snap => {
          const msg = snap.val();
          if (!msg || !msg.timestamp || msg.timestamp < notificationSessionStart) return;
          if (msg.uid === uid) {
            notificationOwnMessageChannels[snap.key] = channelId;
            return;
          }
          const mentioned = Array.isArray(msg.mentions) ? msg.mentions : (msg.mentions && typeof msg.mentions === "object" ? Object.values(msg.mentions) : []);
          if (mentioned.includes(uid)) addChirpNotification({ id: "mention:" + channelId + ":" + snap.key, icon: "📣", title: "You were mentioned", detail: (msg.user || msg.username || "Someone") + " mentioned you in #" + (privateChannels[channelId]?.name || channelId), action: "channel", channel: channelId, timestamp: msg.timestamp });
          if (msg.replyTo && msg.replyTo.key && notificationOwnMessageChannels[msg.replyTo.key]) {
            const targetChannel = msg.replyTo.channel || notificationOwnMessageChannels[msg.replyTo.key];
            addChirpNotification({ id: "reply:" + channelId + ":" + snap.key, icon: "↩️", title: "Someone replied to your message", detail: (msg.user || msg.username || "Someone") + " replied in #" + (privateChannels[channelId]?.name || channelId), action: "channel", channel: targetChannel, timestamp: msg.timestamp });
          }
        };
        watchNotification(ref, "child_added", handler);
      });
      renderNotificationCenter();
    }
    notificationButton.addEventListener("click", () => {
      const opening = notificationCenter.classList.contains("hidden");
      notificationCenter.classList.toggle("hidden", !opening);
      notificationButton.setAttribute("aria-expanded", opening ? "true" : "false");
    });
    document.getElementById("close-notifications").addEventListener("click", () => {
      notificationCenter.classList.add("hidden");
      notificationButton.setAttribute("aria-expanded", "false");
    });
    document.getElementById("mark-notifications-read").addEventListener("click", () => {
      notificationItems.forEach(item => notificationReadIds.add(item.id));
      saveNotificationReadState();
      renderNotificationCenter();
    });
    document.addEventListener("click", event => {
      if (!notificationCenter.contains(event.target) && !notificationButton.contains(event.target)) {
        notificationCenter.classList.add("hidden");
        notificationButton.setAttribute("aria-expanded", "false");
      }
    });

    let chirpInitialAuthResolved = false;
    auth.onAuthStateChanged(async (user) => {
      try {
      if (user) {
        const banRecord = await checkIfBanned(user.uid);
        if (banRecord.banned) {
          await db.ref("users/" + user.uid).update({ online: false, lastSeen: Date.now() }).catch(() => {});
          show("login");
          setMessage("login-error", formatBanNotice(banRecord));
          await auth.signOut();
          return;
        }
        const deviceId = getDeviceId();
        const deviceBanned = await db.ref("bannedDevices/" + deviceId).once("value");
        if (deviceBanned.val() === true) {
          show("login");
          setMessage("login-error", "This device is blocked from using Chirp. Contact a Chirp administrator if you believe this is a mistake.");
          await db.ref("users/" + user.uid).update({ online: false, lastSeen: Date.now() }).catch(() => {});
          await auth.signOut();
          return;
        }
        await claimDevice(user.uid).catch(() => {});
        [currentUserIsAdmin, currentUserIsModerator, currentUserIsJuniorModerator] = await Promise.all([
          checkIfAdmin(user.uid),
          checkIfModerator(user.uid),
          checkIfJuniorModerator(user.uid)
        ]);
        watchSidebarBadges(user);
        authView.classList.add("hidden");
        chatView.classList.remove("hidden");
        const display = user.displayName || (user.email || "").split("@")[0];
        let rank = "";
        if (currentUserIsAdmin) rank = " (Admin)";
        else if (currentUserIsJuniorModerator) rank = " (J Moderator)";
        else if (currentUserIsModerator) rank = " (Mod)";
        userInfo.textContent = display + rank;
        userInfo.classList.toggle("junior-moderator", currentUserIsJuniorModerator && !currentUserIsAdmin);

        const canModerate = currentUserIsAdmin || (currentUserIsModerator && !currentUserIsJuniorModerator);
        document.querySelectorAll(".admin-only").forEach(el => {
          el.classList.toggle("hidden", !canModerate);
        });
        if (currentChannel === "moderation" && !canModerate) currentChannel = "general";

        const userRef = db.ref("users/" + user.uid);
        userRef.update({
          name: display || "User",
          username: (user.email || "").split("@")[0] || "user",
          online: true,
          lastSeen: Date.now()
        });
        userRef.onDisconnect().update({ online: false, lastSeen: Date.now() });

        stopBanStatusListener();
        banStatusRef = db.ref("users/" + user.uid + "/banned");
        banStatusHandler = async (snap) => {
          if (snap.val() !== true || !auth.currentUser || auth.currentUser.uid !== user.uid) return;
          const record = await checkIfBanned(user.uid).catch(() => ({ reason: "No reason was recorded." }));
          const notice = formatBanNotice(record);
          await db.ref("users/" + user.uid).update({ online: false, lastSeen: Date.now() }).catch(() => {});
          show("login");
          setMessage("login-error", notice);
          await auth.signOut();
        };
        banStatusRef.on("value", banStatusHandler);

        renderBuiltInChannels();
        loadOnlineUsers();
        await loadServerConfig();
        startPingListeners(user.uid);
        watchPrivateChannels();
        await synchronizeClanMemberships(user.uid, currentUserIsAdmin).catch(error => console.warn("Clan membership sync could not finish:", error));
        watchHalloweenEvent();
        watchThanksgivingEvent();
        watchChristmasEvent();
        startNotificationCenter(user.uid);
        if (currentChannel === "moderation") showModerationPanel();
        else loadMessages();
        updateAdminTools();
      } else {
        authView.classList.remove("hidden");
        chatView.classList.add("hidden");
        messagesDiv.innerHTML = "";
        userList.innerHTML = "";
        profileRequestCounter += 1;
        profilePanel.classList.remove("active");
        profilePanel.replaceChildren();
        moderationPanel.classList.remove("active");
        currentUserIsAdmin = false;
        currentUserIsModerator = false;
        currentUserIsJuniorModerator = false;
        userInfo.classList.remove("junior-moderator");
        usersCache = {};
        stopPingListeners();
        stopNotificationCenter();
        stopBanStatusListener();
        stopHalloweenEventWatcher();
        stopThanksgivingEventWatcher();
        stopChristmasEventWatcher();
        stopLeaderboardWatcher();
        stopClansWatcher();
        db.ref("privateChannels").off();
        db.ref("channelNameStyles").off();
        privateChannels = {};
        channelNameStyles = {};
        clanByMemberUid = Object.create(null);
        currentChannel = "general";
        setReplyTarget(null);
        watchSidebarBadges(null);
        syncMessageComposerState();
      }
      } finally {
        if (!chirpInitialAuthResolved) {
          chirpInitialAuthResolved = true;
          window.__chirpSplashAppReady?.();
        }
      }
    });

    (function installChirpTermsOfService() {
      const logoutButton = document.getElementById("logout-btn");
      if (!logoutButton || document.getElementById("terms-of-service-btn")) return;

      if (!document.getElementById("chirp-terms-of-service-style")) {
        const style = document.createElement("style");
        style.id = "chirp-terms-of-service-style";
        style.textContent = `
          #terms-of-service-btn { background:#333; color:#fff; border:0; border-radius:4px; padding:6px 12px; cursor:pointer; font-size:13px; }
          #terms-of-service-btn:hover { background:#444; }
          #chirp-terms-overlay button { font:inherit; cursor:pointer; }
          #chirp-terms-overlay .chirp-terms-close { border:0; border-radius:6px; padding:8px 13px; background:#e8edf4; color:#15181e; font-weight:700; }
          #chirp-terms-overlay .chirp-terms-section { margin:0 0 16px; }
          #chirp-terms-overlay .chirp-terms-section h3 { margin:0 0 6px; color:#f5f7fa; font-size:14px; }
          #chirp-terms-overlay .chirp-terms-section p { margin:0; color:#c3c9d2; font-size:13px; line-height:1.65; }
          @media (max-width:600px) { #terms-of-service-btn { padding:6px 8px; font-size:12px; } }
        `;
        document.head.appendChild(style);
      }

      const termsButton = document.createElement("button");
      termsButton.id = "terms-of-service-btn";
      termsButton.type = "button";
      termsButton.textContent = "Terms of Service";
      termsButton.setAttribute("aria-haspopup", "dialog");
      termsButton.setAttribute("aria-label", "View Chirp Terms of Service");

      function openTermsOfService() {
        document.getElementById("chirp-terms-overlay")?.remove();

        const overlay = document.createElement("div");
        overlay.id = "chirp-terms-overlay";
        overlay.style.cssText = "position:fixed;inset:0;z-index:15000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.78);";

        const modal = document.createElement("section");
        modal.setAttribute("role", "dialog");
        modal.setAttribute("aria-modal", "true");
        modal.setAttribute("aria-labelledby", "chirp-terms-title");
        modal.style.cssText = "width:min(680px,100%);max-height:88vh;overflow-y:auto;background:#14171d;color:#eee;border:1px solid #303743;border-radius:12px;padding:22px;box-shadow:0 18px 60px rgba(0,0,0,.6);";

        const header = document.createElement("div");
        header.style.cssText = "display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:18px;";
        const titleWrap = document.createElement("div");
        const title = document.createElement("h2");
        title.id = "chirp-terms-title";
        title.textContent = "Chirp Terms of Service";
        title.style.cssText = "margin:0 0 5px;font-size:22px;color:#fff;";
        const subtitle = document.createElement("p");
        subtitle.textContent = "Simple rules for keeping Chirp useful and welcoming.";
        subtitle.style.cssText = "margin:0;color:#9ca5b2;font-size:13px;line-height:1.5;";
        titleWrap.append(title, subtitle);

        const closeTop = document.createElement("button");
        closeTop.type = "button";
        closeTop.textContent = "✕";
        closeTop.setAttribute("aria-label", "Close Terms of Service");
        closeTop.style.cssText = "flex:0 0 auto;border:1px solid #39414d;border-radius:6px;background:#222831;color:#eee;padding:5px 9px;font-size:16px;";
        header.append(titleWrap, closeTop);

        const intro = document.createElement("p");
        intro.textContent = "By using Chirp, you agree to follow these rules. Please use the service respectfully and responsibly.";
        intro.style.cssText = "margin:0 0 18px;color:#d7dbe2;font-size:13px;line-height:1.65;";

        const sections = [
          ["1. If you are using chirp at a time when teachers deem not ok, then it is all your fault and not the owners, or the other users at chirp. Thisis ment to be an educational tool."],
          ["2. Use Chirp responsibly", "Do not spam, disrupt the service, exploit bugs, attempt unauthorized access, impersonate others, or try to bypass moderation actions."],
          ["3. Your account", "Keep your login information private and take reasonable steps to protect your account. Do not share your password or use another person's account without permission."],
          ["4. Messages and content", "You are responsible for what you post. Do not post unlawful content, content you do not have permission to share, or someone else's private information. You keep ownership of your own content; you allow Chirp to store and display it as needed to provide the service."],
          ["5. Clans and privacy", "Clans are access-restricted, but they are not a guarantee of confidentiality. Other members may copy or capture content they can see. Avoid sharing passwords, addresses, phone numbers, or other sensitive information."],
          ["6. Moderation", "Moderators may remove content or apply mutes, bans, or other limits when needed to protect the community. Do not evade moderation actions or use alternate accounts to continue prohibited behavior."],
          ["7. Service availability", "Chirp may change, suspend, or remove features as it is maintained. We cannot promise uninterrupted availability or that every message will always remain accessible."],
          ["8. Changes to these terms", "These rules may be updated as Chirp changes. Please review them again from this button when needed; continued use of Chirp means you agree to follow the current community rules."]
        ];

        const content = document.createElement("div");
        for (const [headingText, bodyText] of sections) {
          const section = document.createElement("section");
          section.className = "chirp-terms-section";
          const heading = document.createElement("h3");
          heading.textContent = headingText;
          const body = document.createElement("p");
          body.textContent = bodyText;
          section.append(heading, body);
          content.appendChild(section);
        }

        const footer = document.createElement("div");
        footer.style.cssText = "display:flex;justify-content:flex-end;border-top:1px solid #303743;padding-top:15px;margin-top:8px;";
        const closeBottom = document.createElement("button");
        closeBottom.type = "button";
        closeBottom.className = "chirp-terms-close";
        closeBottom.textContent = "Got it";
        footer.appendChild(closeBottom);

        function closeDialog() {
          overlay.remove();
          document.removeEventListener("keydown", onKeyDown);
          termsButton.focus();
        }
        function onKeyDown(event) {
          if (event.key === "Escape" && overlay.isConnected) closeDialog();
        }
        closeTop.addEventListener("click", closeDialog);
        closeBottom.addEventListener("click", closeDialog);
        overlay.addEventListener("click", event => {
          if (event.target === overlay) closeDialog();
        });
        document.addEventListener("keydown", onKeyDown);

        modal.append(header, intro, content, footer);
        overlay.appendChild(modal);
        document.body.appendChild(overlay);
        closeTop.focus();
      }

      termsButton.addEventListener("click", openTermsOfService);
      logoutButton.insertAdjacentElement("beforebegin", termsButton);
    })();

    document.getElementById("logout-btn").addEventListener("click", async () => {
      await releaseAllTemporaryChannelAccess();
      await auth.signOut();
    });

    document.getElementById("channels").addEventListener("click", async (event) => {
      const el = event.target.closest(".channel");
      if (!el) return;
      const requested = el.dataset.channel;
      const previousChannel = currentChannel;
      if (previousChannel === "leaderboard" && requested !== "leaderboard") stopLeaderboardWatcher();
      if (previousChannel === "clans" && requested !== "clans") stopClansWatcher();
      const canModerate = currentUserIsAdmin || (currentUserIsModerator && !currentUserIsJuniorModerator);
      if (requested === "moderation" && !canModerate) {
        currentChannel = "general";
        if (temporaryPrivateChannelAccess.has(previousChannel)) await releaseTemporaryChannelAccess(previousChannel);
        document.querySelectorAll(".channel").forEach(c => c.classList.toggle("active", c.dataset.channel === "general"));
        showChatPanel();
        document.getElementById("current-channel").textContent = "# general";
        loadMessages();
        return;
      }
      document.querySelectorAll(".channel").forEach(c => c.classList.toggle("active", c === el));
      if (requested === "profile") {
        if (auth.currentUser) openUserProfile(auth.currentUser.uid, true);
        return;
      }
      currentChannel = requested;
      if (previousChannel !== requested && temporaryPrivateChannelAccess.has(previousChannel)) {
        await releaseTemporaryChannelAccess(previousChannel);
      }
      if (privateChannels[requested]) setCurrentChannelTitle("# " + (privateChannels[requested].name || "private"), privateChannels[requested]);
      else document.getElementById("current-channel").textContent = requested === "market" ? "# market" : (requested === "leaks" ? "# Leaks" : requested === "clans" ? "# Clans" : "# " + currentChannel);
      if (currentChannel === "moderation") {
        showModerationPanel();
      } else if (currentChannel === "market") {
        showMarketPanel();
      } else if (currentChannel === "leaderboard") {
        showLeaderboardPanel();
      } else if (currentChannel === "clans") {
        showClansPanel();
      } else {
        hideModerationPanel();
        showChatPanel();
        loadMessages();
        updateInviteButton();
        updateAdminTools();
      }
    });

    const createClanButton = document.getElementById("add-channel-btn");
    if (createClanButton) {
      createClanButton.textContent = "Create Clan";
      createClanButton.addEventListener("click", createPrivateChannel);
    }

    function canSendMessages() {
      if (!auth.currentUser || currentChannel === "market" || currentChannel === "moderation" || currentChannel === "leaderboard" || currentChannel === "clans") return false;
      if (currentChannel === "leaks") return currentUserIsAdmin &&
        !profilePanel.classList.contains("active") && !moderationPanel.classList.contains("active") && !messageForm.classList.contains("hidden");
      const isPublic = currentChannel === "general";
      const isPrivateMember = !!privateChannels[currentChannel];
      return (isPublic || isPrivateMember) &&
        !profilePanel.classList.contains("active") &&
        !moderationPanel.classList.contains("active") &&
        !messageForm.classList.contains("hidden");
    }

    function syncMessageComposerState() {
      const enabled = canSendMessages();
      const input = document.getElementById("message-input");
      const send = document.getElementById("send-btn");
      if (input) {
        input.disabled = !enabled;
        input.placeholder = currentChannel === "leaks" && !currentUserIsAdmin ? "Leaks is read-only. Only admins can post." : (currentChannel === "leaks" ? "Post an admin announcement in Leaks…" : "Type a message… use @username to ping");
      }
      if (send) send.disabled = !enabled;
      if (messageForm) messageForm.setAttribute("aria-disabled", String(!enabled));
      updateInviteButton();
      updateAdminTools();
    }

    function updateAdminTools() {
      const clearBtn = document.getElementById("clear-general-btn");
      if (!clearBtn) return;
      clearBtn.classList.toggle("hidden", !(currentUserIsAdmin && currentChannel === "general"));
    }

    async function clearGeneral() {
      if (!currentUserIsAdmin || currentChannel !== "general") return;
      if (!confirm("Delete all messages")) return;
      const snap = await db.ref("messages/general").once("value");
      const updates = {};
      snap.forEach(child => {
        const msg = child.val();
        if (!msg || msg.pinned === true) return;
        updates[child.key] = null;
      });
      if (!Object.keys(updates).length) {
        alert("No messages to delete.");
        return;
      }
      await db.ref("messages/general").update(updates);
    }

    document.getElementById("clear-general-btn").addEventListener("click", () => {
      clearGeneral().catch(err => {
        console.error(err);
        alert("Couldn't clear messages.");
      });
    });

    function updateInviteButton() {
      ["invite-btn", "rename-btn", "delete-channel-btn", "kick-member-btn", "leave-channel-btn", "channel-name-style-btn"].forEach(id => {
        const existing = document.getElementById(id);
        if (existing) existing.remove();
      });
      const header = document.getElementById("chat-header");
      const holder = header && header.querySelector("div");
      const channel = privateChannels[currentChannel];
      const user = auth.currentUser;
      if (!holder || !channel || !user || !channel.members || channel.members[user.uid] !== true) return;
      const isOwner = channel.owner === user.uid;
      const makeBtn = (id, label, onClick, bg) => {
        const btn = document.createElement("button");
        btn.id = id;
        btn.type = "button";
        btn.textContent = label;
        btn.style.cssText = "margin-right: 8px; background: " + bg + "; color: #fff; border: 0; border-radius: 4px; padding: 6px 10px; cursor: pointer;";
        btn.onclick = onClick;
        holder.prepend(btn);
      };
      if (isOwner) {
        makeBtn("delete-channel-btn", "Delete", deleteCurrentChannel, "#e74c3c");
        makeBtn("rename-btn", "Rename", renameCurrentChannel, "#333");
        makeBtn("invite-btn", "Invite", inviteToCurrentChannel, "#333");
        makeBtn("kick-member-btn", "Kick", kickMemberFromCurrentChannel, "#b83232");
        if (currentUserIsAdmin) makeBtn("channel-name-style-btn", "Name Style", styleCurrentChannelName, "#245b9a");
      } else {
        makeBtn("leave-channel-btn", "Leave", leaveCurrentChannel, "#b83232");
      }
    }

    function installChannelNameStyleAnimations() {
      if (document.getElementById("chirp-channel-name-style-animations")) return;
      const style = document.createElement("style");
      style.id = "chirp-channel-name-style-animations";
      style.textContent = `
        .channel-name-label { display:inline-block; }
        .channel-name-fire {
          color:transparent !important;
          background:linear-gradient(0deg,#ff3d00 0%,#ff8c00 25%,#ffe45c 48%,#ff5a00 68%,#b90000 100%);
          background-size:100% 220%;
          background-position:50% 100%;
          background-clip:text;
          -webkit-background-clip:text;
          -webkit-text-fill-color:transparent;
          animation:chirpChannelFire 1.7s ease-in-out infinite alternate;
          font-weight:700;
        }
        .channel-name-rainbow {
          color:transparent !important;
          background:linear-gradient(90deg,#ff4545,#ffad42,#f7e75b,#53d879,#48a9ff,#a66bff,#ff64bd,#ff4545);
          background-size:300% 100%;
          background-position:0% 50%;
          background-clip:text;
          -webkit-background-clip:text;
          -webkit-text-fill-color:transparent;
          animation:chirpChannelRainbow 5s linear infinite;
          font-weight:700;
        }
        @keyframes chirpChannelFire {
          0% { background-position:50% 100%; filter:brightness(.95); }
          100% { background-position:50% 0%; filter:brightness(1.2); }
        }
        @keyframes chirpChannelRainbow {
          0% { background-position:0% 50%; }
          100% { background-position:300% 50%; }
        }
        @media (prefers-reduced-motion:reduce) {
          .channel-name-fire,.channel-name-rainbow { animation:none !important; }
        }
      `;
      (document.head || document.documentElement).appendChild(style);
    }

    function applyChannelNameStyle(element, channel) {
      installChannelNameStyleAnimations();
      if (!element) return;
      element.classList.remove("channel-name-fire", "channel-name-rainbow");
      element.style.removeProperty("color");
      const style = channel && channel.nameStyle;
      if (!style || typeof style !== "object") return;
      if (style.type === "fire") {
        element.classList.add("channel-name-fire");
      } else if (style.type === "rainbow") {
        element.classList.add("channel-name-rainbow");
      } else if (style.type === "color" && typeof style.color === "string" && /^#[0-9a-fA-F]{6}$/.test(style.color)) {
        element.style.color = style.color;
      }
    }

    function makeChannelNameLabel(label, channel) {
      const span = document.createElement("span");
      span.className = "channel-name-label";
      span.textContent = label;
      applyChannelNameStyle(span, channel);
      return span;
    }

    function setCurrentChannelTitle(label, channel = null) {
      const heading = document.getElementById("current-channel");
      if (!heading) return;
      heading.replaceChildren(makeChannelNameLabel(label, channel));
    }

    function makeMessageClanLabels(uid) {
      const clans = uid && clanByMemberUid[uid];
      if (!Array.isArray(clans) || !clans.length) return [];
      return clans.map(clan => {
        const label = document.createElement("span");
        label.className = "message-clan-label channel-name-label";
        label.textContent = "[" + String(clan.name || "Clan") + "]";
        label.style.cssText = "display:inline-block;margin-left:5px;font-size:11px;font-weight:700;vertical-align:baseline;";
        applyChannelNameStyle(label, clan);
        return label;
      });
    }

    function refreshVisibleMessageClanLabels() {
      messagesDiv.querySelectorAll(".message").forEach(message => {
        const meta = message.querySelector(".meta");
        const name = meta && meta.querySelector(".username-link");
        if (!meta || !name) return;
        meta.querySelectorAll(".message-clan-label").forEach(label => label.remove());
        makeMessageClanLabels(message.dataset.uid).forEach(label => name.insertAdjacentElement("afterend", label));
      });
    }

    function rebuildClanMemberLookup(allChannels) {
      const next = Object.create(null);
      Object.entries(allChannels || {}).forEach(([id, clan]) => {
        if (!clan || typeof clan !== "object" || !clan.members) return;
        const record = { name: clan.name || "Clan", nameStyle: channelNameStyles[id] || null, id };
        Object.entries(clan.members).forEach(([uid, active]) => {
          if (active !== true) return;
          if (!next[uid]) next[uid] = [];
          next[uid].push(record);
        });
      });
      Object.values(next).forEach(clans => clans.sort((a, b) => String(a.name).localeCompare(String(b.name))));
      clanByMemberUid = next;
      refreshVisibleMessageClanLabels();
    }

    async function synchronizeClanMemberships(uid, isAdmin) {
      if (!uid) return;
      const [channelsSnap, indexSnap, adminsSnap] = await Promise.all([
        db.ref("privateChannels").once("value"),
        db.ref("userClanMemberships").once("value"),
        isAdmin ? db.ref("admins").once("value") : Promise.resolve(null)
      ]);
      const all = channelsSnap.val() || {};
      const indexes = indexSnap.val() || {};
      if (isAdmin) {
        const adminIds = adminsSnap && adminsSnap.val() || {};
        const memberships = Object.create(null);
        Object.entries(all).forEach(([clanId, clan]) => {
          Object.entries(clan && clan.members || {}).forEach(([memberUid, active]) => {
            if (active === true && adminIds[memberUid] !== true) {
              if (!memberships[memberUid]) memberships[memberUid] = [];
              memberships[memberUid].push(clanId);
            }
          });
        });
        const updates = {};
        Object.entries(memberships).forEach(([memberUid, clanIds]) => {
          const ownerClan = clanIds.find(clanId => all[clanId] && all[clanId].owner === memberUid);
          const indexedClan = clanIds.includes(indexes[memberUid]) ? indexes[memberUid] : null;
          const keepClan = ownerClan || indexedClan || clanIds.slice().sort()[0];
          updates["userClanMemberships/" + memberUid] = keepClan;
          clanIds.filter(clanId => clanId !== keepClan).forEach(clanId => {
            updates["privateChannels/" + clanId + "/members/" + memberUid] = null;
          });
        });
        Object.entries(indexes).forEach(([memberUid]) => {
          if (adminIds[memberUid] === true) updates["userClanMemberships/" + memberUid] = null;
          else if (!memberships[memberUid]) updates["userClanMemberships/" + memberUid] = null;
        });
        if (Object.keys(updates).length) await db.ref().update(updates);
        return;
      }

      const memberships = Object.entries(all)
        .filter(([, clan]) => clan && clan.members && clan.members[uid] === true)
        .map(([clanId]) => clanId);
      if (!memberships.length) {
        if (indexes[uid]) await db.ref("userClanMemberships/" + uid).remove();
        return;
      }
      const ownerClan = memberships.find(clanId => all[clanId] && all[clanId].owner === uid);
      const indexedClan = memberships.includes(indexes[uid]) ? indexes[uid] : null;
      const keepClan = ownerClan || indexedClan || memberships.slice().sort()[0];
      const updates = {};
      memberships.filter(clanId => clanId !== keepClan).forEach(clanId => {
        updates["privateChannels/" + clanId + "/members/" + uid] = null;
      });
      if (Object.keys(updates).length) await db.ref().update(updates);
      if (indexes[uid] !== keepClan) {
        if (indexes[uid]) await db.ref("userClanMemberships/" + uid).remove();
        await db.ref("userClanMemberships/" + uid).set(keepClan);
      }
    }

    async function styleCurrentChannelName() {
      const user = auth.currentUser;
      const channelId = currentChannel;
      const channel = privateChannels[channelId];
      if (!user || !currentUserIsAdmin || !channel || channel.owner !== user.uid) return;

      const currentStyle = channel.nameStyle && typeof channel.nameStyle === "object" ? channel.nameStyle : {};
      const overlay = document.createElement("div");
      overlay.style.cssText = "position:fixed;inset:0;z-index:100000;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(0,0,0,.65);";
      const panel = document.createElement("div");
      panel.style.cssText = "width:min(340px,100%);padding:20px;border-radius:10px;background:#171a20;color:#fff;box-shadow:0 12px 40px rgba(0,0,0,.4);font-family:Arial,sans-serif;";
      const heading = document.createElement("h3");
      heading.textContent = "Clan Name Style";
      heading.style.cssText = "margin:0 0 16px;font-size:17px;";
      const select = document.createElement("select");
      select.style.cssText = "box-sizing:border-box;width:100%;padding:10px;border:1px solid #444;border-radius:6px;background:#242832;color:#fff;font-size:14px;";
      [
        ["default", "Default"],
        ["fire", "Fiery"],
        ["rainbow", "Rainbow"],
        ["color", "Custom color"]
      ].forEach(([value, label]) => {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = label;
        select.appendChild(option);
      });
      select.value = ["fire", "rainbow", "color"].includes(currentStyle.type) ? currentStyle.type : "default";
      const colorWrap = document.createElement("label");
      colorWrap.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:15px;font-size:13px;color:#cbd0d8;";
      colorWrap.append("Choose color");
      const colorInput = document.createElement("input");
      colorInput.type = "color";
      colorInput.value = /^#[0-9a-fA-F]{6}$/.test(currentStyle.color || "") ? currentStyle.color : "#4B91F5";
      colorInput.style.cssText = "width:54px;height:34px;padding:2px;border:1px solid #555;border-radius:5px;background:#242832;cursor:pointer;";
      colorWrap.appendChild(colorInput);
      const actions = document.createElement("div");
      actions.style.cssText = "display:flex;justify-content:flex-end;gap:8px;margin-top:20px;";
      const cancel = document.createElement("button");
      cancel.type = "button";
      cancel.textContent = "Cancel";
      cancel.style.cssText = "padding:8px 13px;border:0;border-radius:5px;background:#343943;color:#fff;cursor:pointer;";
      const save = document.createElement("button");
      save.type = "button";
      save.textContent = "Save";
      save.style.cssText = "padding:8px 15px;border:0;border-radius:5px;background:#245b9a;color:#fff;font-weight:700;cursor:pointer;";
      actions.append(cancel, save);
      panel.append(heading, select, colorWrap, actions);
      overlay.appendChild(panel);
      document.body.appendChild(overlay);
      const close = () => overlay.remove();
      select.addEventListener("change", () => {
        colorWrap.style.display = select.value === "color" ? "flex" : "none";
      });
      colorWrap.style.display = select.value === "color" ? "flex" : "none";
      cancel.addEventListener("click", close);
      overlay.addEventListener("click", event => {
        if (event.target === overlay) close();
      });
      save.addEventListener("click", async () => {
        let nextStyle = null;
        if (select.value === "fire") nextStyle = { type: "fire" };
        else if (select.value === "rainbow") nextStyle = { type: "rainbow" };
        else if (select.value === "color") nextStyle = { type: "color", color: colorInput.value.toUpperCase() };
        save.disabled = true;
        save.textContent = "Saving...";
        try {
          const styleRef = db.ref("channelNameStyles/" + channelId);
          if (nextStyle) await styleRef.set(nextStyle);
          else await styleRef.remove();
          channel.nameStyle = nextStyle;
          renderPrivateChannels();
          setCurrentChannelTitle("# " + (channel.name || "private"), channel);
          close();
        } catch (err) {
          console.error(err);
          save.disabled = false;
          save.textContent = "Save";
          alert("Couldn't save the clan name style. Check your Firebase rules and try again.");
        }
      });
    }

    async function kickMemberFromCurrentChannel() {
      const user = auth.currentUser;
      const channelId = currentChannel;
      const channel = privateChannels[channelId];
      if (!user || !channel || channel.owner !== user.uid) return;

      try {
        const memberIds = Object.entries(channel.members || {})
          .filter(([uid, isMember]) => uid !== channel.owner && isMember === true)
          .map(([uid]) => uid);
        if (!memberIds.length) {
          alert("There are no other members to kick.");
          return;
        }
        const usersSnap = await db.ref("users").once("value");
        const users = usersSnap.val() || {};
        const members = memberIds.map(uid => ({
          uid,
          username: String((users[uid] && (users[uid].username || users[uid].name)) || uid)
        }));
        const roster = members.map(member => member.username).join(", ");
        const wanted = prompt("Enter the username of the member to kick from #" + (channel.name || channelId) + ".\nMembers: " + roster);
        if (!wanted) return;
        const normalized = wanted.trim().toLowerCase().replace(/^@/, "");
        const target = members.find(member => member.username.toLowerCase() === normalized);
        if (!target) {
          alert("No channel member matched that username. Use one of: " + roster);
          return;
        }
        if (!confirm("Remove " + target.username + " from this clan? They can be invited again later.")) return;
        const targetAdmin = (await db.ref("admins/" + target.uid).once("value")).val() === true;
        const updates = {};
        updates["privateChannels/" + channelId + "/members/" + target.uid] = null;
        if (!targetAdmin) {
          const membershipSnap = await db.ref("userClanMemberships/" + target.uid).once("value");
          if (membershipSnap.val() === channelId) updates["userClanMemberships/" + target.uid] = null;
        }
        await db.ref().update(updates);
        alert(target.username + " was kicked from the clan.");
      } catch (err) {
        console.error(err);
        alert("Couldn't remove that member from the clan. Check your Firebase rules and try again.");
      }
    }

    async function leaveCurrentChannel() {
      const user = auth.currentUser;
      const channelId = currentChannel;
      const channel = privateChannels[channelId];
      if (!user || !channel || channel.owner === user.uid || !channel.members || channel.members[user.uid] !== true) return;
      if (!confirm("Leave clan #" + (channel.name || channelId) + "? You will need an invitation to rejoin.")) return;
      try {
        const updates = {};
        updates["privateChannels/" + channelId + "/members/" + user.uid] = null;
        const membershipSnap = await db.ref("userClanMemberships/" + user.uid).once("value");
        if (membershipSnap.val() === channelId) updates["userClanMemberships/" + user.uid] = null;
        await db.ref().update(updates);
        currentChannel = "general";
        document.querySelectorAll(".channel").forEach(el => el.classList.toggle("active", el.dataset.channel === "general"));
        document.getElementById("current-channel").textContent = "# general";
        showChatPanel();
        loadMessages();
      } catch (err) {
        console.error(err);
        alert("Couldn't leave this channel. Check your Firebase rules and try again.");
      }
    }

    async function renameCurrentChannel() {
      if (!auth.currentUser) return;
      const channel = privateChannels[currentChannel];
      if (!channel || channel.owner !== auth.currentUser.uid) return;
      const name = prompt("New clan name:", channel.name || "");
      if (!name) return;
      const clean = name.trim().replace(/^#+/, "");
      if (!/^[a-zA-Z0-9 _-]{2,20}$/.test(clean)) {
        alert("Use 2–20 letters, numbers, spaces, - or _.");
        return;
      }
      try {
        await db.ref("privateChannels/" + currentChannel + "/name").set(clean);
        channel.name = clean;
        renderPrivateChannels();
        setCurrentChannelTitle("# " + clean, channel);
      } catch (err) {
        console.error(err);
        alert("Couldn't rename the clan.");
      }
    }

    async function deleteCurrentChannel() {
      if (!auth.currentUser) return;
      const channel = privateChannels[currentChannel];
      if (!channel || channel.owner !== auth.currentUser.uid) return;
      if (!confirm("Delete this clan and its messages? This cannot be undone.")) return;
      try {
        const [membershipSnap, adminsSnap] = await Promise.all([
          db.ref("userClanMemberships").once("value"),
          db.ref("admins").once("value")
        ]);
        const memberships = membershipSnap.val() || {};
        const adminIds = adminsSnap.val() || {};
        const updates = {};
        Object.entries(channel.members || {}).forEach(([memberUid, active]) => {
          if (active === true && adminIds[memberUid] !== true && memberships[memberUid] === currentChannel) {
            updates["userClanMemberships/" + memberUid] = null;
          }
        });
        updates["privateChannels/" + currentChannel] = null;
        updates["messages/" + currentChannel] = null;
        await db.ref().update(updates);
        currentChannel = "general";
        document.querySelectorAll(".channel").forEach(c => c.classList.toggle("active", c.dataset.channel === "general"));
        document.getElementById("current-channel").textContent = "# general";
        showChatPanel();
        loadMessages();
      } catch (err) {
        console.error(err);
        alert("Couldn't delete clan. Check your Firebase rules and try again.");
      }
    }

    async function createPrivateChannel() {
      if (!auth.currentUser) return;
      const uid = auth.currentUser.uid;
      const existing = await db.ref("privateChannels/" + uid).once("value");
      if (existing.exists()) {
        alert("You can only make 1 channel.");
        return;
      }
      const name = prompt("Clan name (letters, numbers, spaces, 2–20 characters):");
      if (!name) return;
      const clean = name.trim().replace(/^#+/, "");
      if (!/^[a-zA-Z0-9 _-]{2,20}$/.test(clean)) {
        alert("Use 2–20 letters, numbers, spaces, - or _.");
        return;
      }
      try {
        await db.ref("privateChannels/" + uid).set({
          name: clean,
          owner: uid,
          createdAt: Date.now(),
          members: { [uid]: true }
        });
        if (!currentUserIsAdmin) await db.ref("userClanMemberships/" + uid).set(uid);
        alert("Clan created. Only people you invite can join it.");
      } catch (err) {
        console.error(err);
        alert("Couldn't create clan. Check your Firebase rules if you see PERMISSION_DENIED.");
      }
    }

    async function inviteToCurrentChannel() {
      if (!auth.currentUser) return;
      const channelId = currentChannel;
      const channel = privateChannels[channelId];
      if (!channel || channel.owner !== auth.currentUser.uid) return;
      const username = prompt("Username to invite:");
      if (!username) return;
      const wanted = username.trim().toLowerCase().replace(/^@/, "");
      const [usersSnap, channelsSnap] = await Promise.all([
        db.ref("users").once("value"),
        db.ref("privateChannels").once("value")
      ]);
      const users = usersSnap.val() || {};
      const allChannels = channelsSnap.val() || {};
      const match = Object.entries(users).find(([, u]) => String(u.username || "").toLowerCase() === wanted);
      if (!match) {
        alert("No user found with that username.");
        return;
      }
      const [inviteUid, inviteUser] = match;
      if (inviteUid === auth.currentUser.uid) {
        alert("You are already the leader of this clan.");
        return;
      }
      try {
        const targetAdmin = (await db.ref("admins/" + inviteUid).once("value")).val() === true;
        let existingIndex = null;
        if (!targetAdmin) {
          const currentMemberships = Object.entries(allChannels)
            .filter(([, clan]) => clan && clan.members && clan.members[inviteUid] === true)
            .map(([id]) => id);
          existingIndex = (await db.ref("userClanMemberships/" + inviteUid).once("value")).val();
          const occupiedClan = currentMemberships.find(id => id !== channelId);
          if (occupiedClan || (existingIndex && existingIndex !== channelId)) {
            const occupied = allChannels[occupiedClan || existingIndex];
            alert((inviteUser.name || inviteUser.username || "This user") + " is already in the clan \"" + String(occupied && occupied.name || "another clan") + "\". They must leave it before joining another.");
            return;
          }
        }
        await db.ref("privateChannels/" + channelId + "/members/" + inviteUid).set(true);
        if (!targetAdmin) {
          try {
            if (existingIndex !== channelId) await db.ref("userClanMemberships/" + inviteUid).set(channelId);
          } catch (indexError) {
            await db.ref("privateChannels/" + channelId + "/members/" + inviteUid).remove().catch(() => {});
            throw indexError;
          }
        }
        alert((inviteUser.name || inviteUser.username || "User") + " was invited.");
      } catch (err) {
        console.error(err);
        alert("Couldn't invite that user. They may already belong to another clan, or Firebase rules may need updating.");
      }
    }

    function renderPrivateChannels() {
      const list = document.getElementById("channels");
      list.querySelectorAll(".private-channel").forEach(el => el.remove());
      Object.entries(privateChannels).forEach(([id, channel]) => {
        const el = document.createElement("div");
        el.className = "channel private-channel";
        el.dataset.channel = id;
        el.appendChild(makeChannelNameLabel("# " + (channel.name || "private"), channel));
        if (temporaryPrivateChannelAccess.has(id)) el.title = "Temporary admin access — leaving this channel removes your temporary membership";
        if (id === currentChannel) el.classList.add("active");
        list.appendChild(el);
      });
    }

    function ensureBuiltinChannel(id, label, beforeElement = null) {
      const channels = document.getElementById("channels");
      if (!channels) return null;
      let el = channels.querySelector('.channel[data-channel="' + id + '"]');
      if (!el) {
        el = document.createElement("div");
        el.className = "channel";
        el.dataset.channel = id;
      }
      el.textContent = label;
      if (id === "market") el.title = christmasEventEnabled ? "Christmas event market" : (thanksgivingEventEnabled ? "Thanksgiving event market" : "Halloween event shop");
      else if (id === "leaks") el.title = "Read-only for non-admins";
      else if (id === "leaderboard") el.title = "Top 10 users by level";
      else if (id === "clans") el.title = "Top 5 clans by combined member XP";
      if (beforeElement && beforeElement.parentNode === channels) channels.insertBefore(el, beforeElement);
      else channels.appendChild(el);
      el.classList.toggle("active", id === currentChannel);
      return el;
    }

    function renderBuiltInChannels() {
      const channels = document.getElementById("channels");
      if (!channels) return;
      const moderationEl = channels.querySelector('[data-channel="moderation"]');
      const currentMarket = channels.querySelector('[data-channel="market"]');
      const marketEventActive = halloweenEventEnabled || thanksgivingEventEnabled || christmasEventEnabled;
      if (marketEventActive) {
        ensureBuiltinChannel("market", "# market", moderationEl);
      } else if (currentMarket) {
        currentMarket.remove();
      }
      ensureBuiltinChannel("leaks", "# Leaks", moderationEl);
      ensureBuiltinChannel("leaderboard", "# Leaderboard", moderationEl);
      const leaderboardEl = channels.querySelector('[data-channel="leaderboard"]');
      ensureBuiltinChannel("clans", "# Clans", moderationEl);
      const clansEl = channels.querySelector('[data-channel="clans"]');
      if (leaderboardEl && clansEl) channels.insertBefore(clansEl, leaderboardEl.nextSibling);
      if (currentChannel === "market" && !marketEventActive) {
        currentChannel = "general";
        document.querySelectorAll(".channel").forEach(el => el.classList.toggle("active", el.dataset.channel === "general"));
        document.getElementById("current-channel").textContent = "# general";
        showChatPanel();
        loadMessages();
      } else if (currentChannel === "market") {
        if (christmasEventEnabled) renderChristmasMarketPanel().catch(console.error);
        else if (thanksgivingEventEnabled) renderThanksgivingMarketPanel().catch(console.error);
        else renderHalloweenMarketPanel().catch(console.error);
      }
    }

    function watchHalloweenEvent() {
      stopHalloweenEventWatcher();
      halloweenEventRef = db.ref("config/halloweenEvent/enabled");
      halloweenEventHandler = snap => {
        const previousValue = halloweenEventEnabled;
        halloweenEventEnabled = snap.val() === true;
        renderBuiltInChannels();
        if (previousValue !== halloweenEventEnabled && currentChannel === "moderation" && currentUserIsAdmin) {
          renderModerationList().catch(console.error);
        }
      };
      halloweenEventRef.on("value", halloweenEventHandler, err => console.warn("Halloween event status could not be read:", err));
    }

    function watchThanksgivingEvent() {
      stopThanksgivingEventWatcher();
      thanksgivingEventRef = db.ref("config/thanksgivingEvent/enabled");
      thanksgivingEventHandler = snap => {
        const previousValue = thanksgivingEventEnabled;
        thanksgivingEventEnabled = snap.val() === true;
        renderBuiltInChannels();
        if (previousValue !== thanksgivingEventEnabled && currentChannel === "moderation" && currentUserIsAdmin) {
          renderModerationList().catch(console.error);
        }
        if (previousValue !== thanksgivingEventEnabled && profilePanel.classList.contains("active") && profilePanel.dataset.profileUid) {
          openUserProfile(profilePanel.dataset.profileUid, profilePanel.dataset.editing === "true").catch(console.error);
        }
      };
      thanksgivingEventRef.on("value", thanksgivingEventHandler, err => console.warn("Thanksgiving event status could not be read:", err));
    }

    function watchChristmasEvent() {
      stopChristmasEventWatcher();
      christmasEventRef = db.ref("config/christmasEvent/enabled");
      christmasEventHandler = snap => {
        const previousValue = christmasEventEnabled;
        christmasEventEnabled = snap.val() === true;
        renderBuiltInChannels();
        if (previousValue !== christmasEventEnabled && currentChannel === "moderation" && currentUserIsAdmin) {
          renderModerationList().catch(console.error);
        }
        if (previousValue !== christmasEventEnabled && profilePanel.classList.contains("active") && profilePanel.dataset.profileUid) {
          openUserProfile(profilePanel.dataset.profileUid, profilePanel.dataset.editing === "true").catch(console.error);
        }
      };
      christmasEventRef.on("value", christmasEventHandler, err => console.warn("Christmas event status could not be read:", err));
    }

    function containsHalloweenThemeWord(text) {
      return HALLOWEEN_THEME_REGEX.test(String(text || ""));
    }

    function showMarketPanel() {
      if (!halloweenEventEnabled && !thanksgivingEventEnabled && !christmasEventEnabled) {
        currentChannel = "general";
        document.getElementById("current-channel").textContent = "# general";
        document.querySelectorAll(".channel").forEach(el => el.classList.toggle("active", el.dataset.channel === "general"));
        showChatPanel();
        loadMessages();
        return;
      }
      messagesDiv.classList.add("hidden");
      messageForm.classList.add("hidden");
      profilePanel.classList.remove("active", "editing");
      moderationPanel.classList.add("active");
      moderationPanel.replaceChildren();
      syncMessageComposerState();
      const renderer = christmasEventEnabled ? renderChristmasMarketPanel : (thanksgivingEventEnabled ? renderThanksgivingMarketPanel : renderHalloweenMarketPanel);
      renderer().catch(err => {
        console.error("Could not render the seasonal Market:", err);
        moderationPanel.textContent = "Couldn't load the Market. Please refresh and try again.";
      });
    }

    async function renderHalloweenMarketPanel() {
      if (currentChannel !== "market" || !auth.currentUser || !halloweenEventEnabled) return;
      const uid = auth.currentUser.uid;
      const requestId = (window.__chirpMarketRenderId = (window.__chirpMarketRenderId || 0) + 1);
      moderationPanel.replaceChildren();

      const heading = document.createElement("h2");
      heading.textContent = "Halloween Market";
      const intro = document.createElement("p");
      intro.textContent = "Earn Halloween coins by sending messages with Halloween-themed words while the event is on. Each qualifying message earns 1 coin.";
      intro.style.cssText = "max-width:680px;color:#abb3bf;line-height:1.55;";

      const coinsCard = document.createElement("div");
      coinsCard.style.cssText = "margin:16px 0;padding:16px;background:#171a20;border:1px solid #333a45;border-radius:10px;max-width:560px;";
      coinsCard.textContent = "Loading your Halloween coins…";
      moderationPanel.append(heading, intro, coinsCard);

      const [claimsSnap, badgeSnap] = await Promise.all([
        db.ref("users/" + uid + "/halloweenCoinClaims").once("value"),
        db.ref("userBadges/" + uid + "/Halloween").once("value")
      ]);
      if (requestId !== window.__chirpMarketRenderId || currentChannel !== "market" || !moderationPanel.isConnected) return;

      const claims = claimsSnap.val() || {};
      const claimIds = HALLOWEEN_COIN_SLOTS.filter(slot => !!claims[slot]);
      const coinCount = claimIds.length;
      const alreadyOwned = badgeSnap.val() === true || badgeSnap.val() === "true" || badgeSnap.val() === 1;
      coinsCard.replaceChildren();

      const balance = document.createElement("h3");
      balance.textContent = "Halloween coins: " + coinCount + " / 10";
      balance.style.cssText = "margin:0 0 8px;color:#ffb454;font-size:21px;";
      const progress = document.createElement("div");
      progress.style.cssText = "height:10px;background:#303640;border-radius:99px;overflow:hidden;margin-bottom:14px;";
      const bar = document.createElement("div");
      bar.style.cssText = "height:100%;width:" + Math.min(100, coinCount * 10) + "%;background:linear-gradient(90deg,#f07821,#ffbd4a);border-radius:99px;";
      progress.appendChild(bar);

      const details = document.createElement("p");
      details.textContent = "Words that can earn coins include halloween, pumpkin, ghost, spooky, witch, skeleton, candy, trick, treat, haunted, monster, vampire, bat, costume, spider, zombie, boo, cauldron, and jack-o'-lantern. One coin is awarded per qualifying message.";
      details.style.cssText = "margin:0 0 14px;color:#aeb5c0;font-size:13px;line-height:1.5;";

      const packCard = document.createElement("section");
      packCard.style.cssText = "display:flex;align-items:center;gap:14px;padding:14px;background:linear-gradient(135deg,#39210f,#1d1e22);border:1px solid #8e4c1b;border-radius:10px;";
      const packIcon = document.createElement("div");
      packIcon.textContent = "🎃";
      packIcon.setAttribute("aria-hidden", "true");
      packIcon.style.cssText = "font-size:42px;line-height:1;";
      const packInfo = document.createElement("div");
      packInfo.style.cssText = "flex:1;min-width:0;";
      const packTitle = document.createElement("h3");
      packTitle.textContent = "Halloween Pack";
      packTitle.style.cssText = "margin:0 0 4px;color:#ffd09a;";
      const packDescription = document.createElement("p");
      packDescription.textContent = "Costs 10 earned coins and gives the Halloween badge. The reward is guaranteed; no coins are spent on a chance-based draw.";
      packDescription.style.cssText = "margin:0;color:#c3c7ce;font-size:13px;line-height:1.4;";
      packInfo.append(packTitle, packDescription);
      packCard.append(packIcon, packInfo);

      const openButton = document.createElement("button");
      openButton.type = "button";
      openButton.textContent = alreadyOwned ? "Halloween badge already owned" : "Open Halloween Pack — 10 coins";
      openButton.disabled = alreadyOwned || coinCount < 10;
      openButton.style.cssText = "margin-top:12px;border:0;border-radius:7px;padding:10px 14px;background:" + (openButton.disabled ? "#454a52" : "#c66a1b") + ";color:#fff;font-weight:700;cursor:" + (openButton.disabled ? "not-allowed" : "pointer") + ";";
      openButton.addEventListener("click", async () => {
        if (openButton.disabled || !halloweenEventEnabled || !auth.currentUser || auth.currentUser.uid !== uid) return;
        openButton.disabled = true;
        try {
          const freshClaimsSnap = await db.ref("users/" + uid + "/halloweenCoinClaims").once("value");
          const freshClaims = freshClaimsSnap.val() || {};
          const freshClaimIds = HALLOWEEN_COIN_SLOTS.filter(slot => !!freshClaims[slot]);
          if (freshClaimIds.length < 10) throw new Error("You need 10 Halloween coins to open this pack.");
          const freshBadgeValue = (await db.ref("userBadges/" + uid + "/Halloween").once("value")).val();
          if (freshBadgeValue === true || freshBadgeValue === "true" || freshBadgeValue === 1) {
            throw new Error("You already own the Halloween badge.");
          }
          if (!halloweenEventEnabled) throw new Error("The Halloween event has ended.");

          const updates = {};
          freshClaimIds.forEach(slot => { updates["users/" + uid + "/halloweenCoinClaims/" + slot] = null; });
          updates["userBadges/" + uid + "/Halloween"] = true;
          await db.ref().update(updates);
          alert("Pack opened! You received the Halloween badge.");
          await renderHalloweenMarketPanel();
        } catch (err) {
          console.error("Halloween pack opening failed:", err);
          alert("Couldn't open the Halloween pack: " + (err.code || err.message || "unknown error"));
          openButton.disabled = false;
        }
      });

      coinsCard.append(balance, progress, details, packCard, openButton);
    }

    async function setHalloweenEventEnabled(enabled) {
      if (!(await verifyFreshRole("admin"))) {
        alert("Only verified admins can turn the Halloween event on or off.");
        return;
      }
      const updates = { "config/halloweenEvent/enabled": enabled === true };
      if (enabled === true) {
        updates["config/thanksgivingEvent/enabled"] = false;
        updates["config/christmasEvent/enabled"] = false;
      }
      await db.ref().update(updates);
      halloweenEventEnabled = enabled === true;
      if (enabled === true) {
        thanksgivingEventEnabled = false;
        christmasEventEnabled = false;
      }
      renderBuiltInChannels();
    }

    async function setThanksgivingEventEnabled(enabled) {
      if (!(await verifyFreshRole("admin"))) {
        alert("Only verified admins can turn the Thanksgiving event on or off.");
        return;
      }
      const updates = { "config/thanksgivingEvent/enabled": enabled === true };
      if (enabled === true) {
        updates["config/halloweenEvent/enabled"] = false;
        updates["config/christmasEvent/enabled"] = false;
      }
      await db.ref().update(updates);
      thanksgivingEventEnabled = enabled === true;
      if (enabled === true) {
        halloweenEventEnabled = false;
        christmasEventEnabled = false;
      }
      renderBuiltInChannels();
    }

    async function setChristmasEventEnabled(enabled) {
      if (!(await verifyFreshRole("admin"))) {
        alert("Only verified admins can turn the Christmas event on or off.");
        return;
      }
      const updates = { "config/christmasEvent/enabled": enabled === true };
      if (enabled === true) {
        updates["config/halloweenEvent/enabled"] = false;
        updates["config/thanksgivingEvent/enabled"] = false;
      }
      await db.ref().update(updates);
      christmasEventEnabled = enabled === true;
      if (enabled === true) {
        halloweenEventEnabled = false;
        thanksgivingEventEnabled = false;
      }
      renderBuiltInChannels();
    }

    function formatThanksgivingWait(milliseconds) {
      const totalMinutes = Math.max(1, Math.ceil(milliseconds / 60000));
      const hours = Math.floor(totalMinutes / 60);
      const minutes = totalMinutes % 60;
      return hours ? hours + "h " + minutes + "m" : minutes + "m";
    }

    function formatThanksgivingTokens(value) {
      return Math.max(0, Number(value || 0)).toLocaleString(undefined, { maximumFractionDigits: 2 });
    }

    function getThanksgivingDailyReward(balance) {
      return THANKSGIVING_DAILY_BASE_TOKENS + Math.max(0, Number(balance || 0)) * THANKSGIVING_DAILY_GROWTH_RATE;
    }

    async function claimThanksgivingDailyTokens(uid, button) {
      const user = auth.currentUser;
      if (!user || user.uid !== uid || !thanksgivingEventEnabled) return;
      if (button) button.disabled = true;
      try {
        const [tokensSnap, claimSnap] = await Promise.all([
          db.ref("users/" + uid + "/tokens").once("value"),
          db.ref("users/" + uid + "/thanksgivingLastClaim").once("value")
        ]);
        const now = Date.now();
        const lastClaim = Number(claimSnap.val() || 0);
        const remaining = lastClaim ? THANKSGIVING_DAILY_COOLDOWN - (now - lastClaim) : 0;
        if (remaining > 0) throw new Error("Your next daily token claim is available in " + formatThanksgivingWait(remaining) + ".");
        const balance = Math.max(0, Number(tokensSnap.val() || 0));
        const reward = getThanksgivingDailyReward(balance);
        const nextBalance = balance + reward;
        const updates = {};
        updates["users/" + uid + "/tokens"] = nextBalance;
        updates["users/" + uid + "/thanksgivingLastClaim"] = now;
        await db.ref().update(updates);
        alert("You claimed " + formatThanksgivingTokens(reward) + " Thanksgiving tokens! Your next daily reward will be " + formatThanksgivingTokens(getThanksgivingDailyReward(nextBalance)) + " tokens.");
        await openUserProfile(uid, profilePanel.classList.contains("editing"));
      } catch (err) {
        console.error("Thanksgiving daily token claim failed:", err);
        alert(err.message || ("Couldn't claim daily tokens: " + (err.code || "unknown error")));
        if (button && button.isConnected) button.disabled = false;
      }
    }

    function formatChristmasWait(milliseconds) {
      const totalMinutes = Math.max(1, Math.ceil(milliseconds / 60000));
      const hours = Math.floor(totalMinutes / 60);
      const minutes = totalMinutes % 60;
      return hours ? hours + "h " + minutes + "m" : minutes + "m";
    }

    function formatChristmasTokens(value) {
      return Math.max(0, Number(value || 0)).toLocaleString(undefined, { maximumFractionDigits: 2 });
    }

    function getChristmasDailyReward(balance) {
      return CHRISTMAS_DAILY_BASE_TOKENS + Math.max(0, Number(balance || 0)) * CHRISTMAS_DAILY_GROWTH_RATE;
    }

    async function claimChristmasDailyTokens(uid, button) {
      const user = auth.currentUser;
      if (!user || user.uid !== uid || !christmasEventEnabled) return;
      if (button) button.disabled = true;
      try {
        const [tokensSnap, claimSnap] = await Promise.all([
          db.ref("users/" + uid + "/tokens").once("value"),
          db.ref("users/" + uid + "/christmasLastClaim").once("value")
        ]);
        const now = Date.now();
        const lastClaim = Number(claimSnap.val() || 0);
        const remaining = lastClaim ? CHRISTMAS_DAILY_COOLDOWN - (now - lastClaim) : 0;
        if (remaining > 0) throw new Error("Your next daily token claim is available in " + formatChristmasWait(remaining) + ".");
        const balance = Math.max(0, Number(tokensSnap.val() || 0));
        const reward = getChristmasDailyReward(balance);
        const nextBalance = balance + reward;
        const updates = {};
        updates["users/" + uid + "/tokens"] = nextBalance;
        updates["users/" + uid + "/christmasLastClaim"] = now;
        await db.ref().update(updates);
        alert("You claimed " + formatChristmasTokens(reward) + " Christmas tokens! Your next daily reward will be " + formatChristmasTokens(getChristmasDailyReward(nextBalance)) + " tokens.");
        await openUserProfile(uid, profilePanel.classList.contains("editing"));
      } catch (err) {
        console.error("Christmas daily token claim failed:", err);
        alert(err.message || ("Couldn't claim daily tokens: " + (err.code || "unknown error")));
        if (button && button.isConnected) button.disabled = false;
      }
    }

    async function adjustThanksgivingTokens(uid, direction) {
      if (!(await verifyFreshRole("admin"))) {
        alert("Only verified admins can adjust user tokens.");
        return;
      }
      const verb = direction > 0 ? "add to" : "take from";
      const entered = prompt("How many tokens should be " + verb + " this user?", "1000");
      if (entered === null) return;
      const amount = Number(entered.trim());
      if (!Number.isSafeInteger(amount) || amount <= 0 || amount > 100000000) {
        alert("Enter a whole number between 1 and 100,000,000.");
        return;
      }
      const ref = db.ref("users/" + uid + "/tokens");
      try {
        const transaction = await ref.transaction(current => {
          const balance = Math.max(0, Number(current || 0));
          const next = balance + direction * amount;
          return next < 0 ? undefined : next;
        });
        if (!transaction.committed) throw new Error(direction < 0 ? "The user does not have enough tokens." : "The token balance could not be updated.");
        alert(amount.toLocaleString() + " tokens " + (direction > 0 ? "added to" : "taken from") + " the user.");
        await openUserProfile(uid, uid === auth.currentUser.uid && profilePanel.classList.contains("editing"));
      } catch (err) {
        console.error("Admin token adjustment failed:", err);
        alert("Couldn't adjust tokens: " + (err.message || err.code || "unknown error"));
      }
    }

    async function grantGoldenTurkeyBadge(uid) {
      try {
        const badgeRef = db.ref("userBadges/" + uid + "/Golden Turkey");
        const badgeSnap = await badgeRef.once("value");
        if (badgeSnap.val() === true || badgeSnap.val() === "true" || badgeSnap.val() === 1) return;
        await badgeRef.set(true);
      } catch (err) {
        console.warn("Golden Turkey collectible saved, but its badge could not be granted:", err);
        alert("Your Golden Turkey was saved, but the Golden Turkey badge could not be granted. Check the Firebase rules update.");
      }
    }

    async function grantGoldenSantaBadge(uid) {
      try {
        const badgeRef = db.ref("userBadges/" + uid + "/Golden Santa");
        const badgeSnap = await badgeRef.once("value");
        if (badgeSnap.val() === true || badgeSnap.val() === "true" || badgeSnap.val() === 1) return;
        await badgeRef.set(true);
      } catch (err) {
        console.warn("Golden Santa collectible saved, but its badge could not be granted:", err);
        alert("Your Golden Santa was saved, but the Golden Santa badge could not be granted. Check the Firebase rules update.");
      }
    }

    const THANKSGIVING_WHEEL_START_ANGLE = 250;
    const THANKSGIVING_WHEEL_SPIN_DURATION = 4500; // ms for the spin animation
    const THANKSGIVING_WHEEL_EXTRA_TURNS = 6;

    function pickWeightedThanksgivingTurkey() {
      const total = THANKSGIVING_TURKEYS.reduce((sum, t) => sum + t.segmentPercent, 0);
      let roll = Math.random() * total;
      for (const turkey of THANKSGIVING_TURKEYS) {
        roll -= turkey.segmentPercent;
        if (roll <= 0) return turkey;
      }
      return THANKSGIVING_TURKEYS[THANKSGIVING_TURKEYS.length - 1];
    }

    function getThanksgivingSegmentRange(turkey) {
      let start = 0;
      for (const t of THANKSGIVING_TURKEYS) {
        const span = t.segmentPercent * 3.6;
        if (t.key === turkey.key) return { start, end: start + span };
        start += span;
      }
      return { start: 0, end: 360 };
    }

    function getThanksgivingTargetRotation(prize) {
      const range = getThanksgivingSegmentRange(prize);
      // Pick a random angle inside the segment (pointer space)
      const pointerAngle = range.start + Math.random() * (range.end - range.start);
      // Convert to wheel rotation so the pointer lands on it
      // pointerAngle = (360 - (rotation % 360)) % 360
      let rotation = (360 - pointerAngle) % 360;
      return rotation;
    }

    function getThanksgivingWheelPrize(rotation) {
      const pointerAngle = ((360 - (rotation % 360)) % 360 + 360) % 360;
      let cumulative = 0;
      for (const turkey of THANKSGIVING_TURKEYS) {
        cumulative += turkey.segmentPercent * 3.6;
        if (pointerAngle < cumulative) return turkey;
      }
      return THANKSGIVING_TURKEYS[THANKSGIVING_TURKEYS.length - 1];
    }

    function activateThanksgivingWheel(button, wheelDisc, resultNote, pending) {
      if (!button || !wheelDisc || !pending) return;
      if (button._thanksgivingWheelFrame) cancelAnimationFrame(button._thanksgivingWheelFrame);
      button.dataset.wheelMode = "spinning";
      button.disabled = true;
      button.textContent = "Spinning…";
      button.style.opacity = ".75";
      button.style.cursor = "wait";
      const prize = THANKSGIVING_TURKEYS.find(t => t.key === pending.prizeKey) || THANKSGIVING_TURKEYS[0];
      const baseTarget = Number(pending.targetRotation) || getThanksgivingTargetRotation(prize);
      const startRotation = THANKSGIVING_WHEEL_START_ANGLE;
      const totalRotation = startRotation + (THANKSGIVING_WHEEL_EXTRA_TURNS * 360) + ((baseTarget - startRotation) % 360 + 360) % 360;
      const startTime = Date.now();
      const duration = THANKSGIVING_WHEEL_SPIN_DURATION;

      const easeOutCubic = t => 1 - Math.pow(1 - t, 3);

      const draw = () => {
        if (!button.isConnected || !wheelDisc.isConnected || button.dataset.wheelMode !== "spinning") return;
        const elapsed = Date.now() - startTime;
        const progress = Math.min(1, elapsed / duration);
        const eased = easeOutCubic(progress);
        const rotation = startRotation + (totalRotation - startRotation) * eased;
        wheelDisc.style.transform = "rotate(" + rotation + "deg)";
        if (resultNote && resultNote.isConnected) {
          resultNote.textContent = progress < 1 ? "Spinning the turkey wheel…" : "Landing on " + prize.label + "…";
        }
        if (progress < 1) {
          button._thanksgivingWheelFrame = requestAnimationFrame(draw);
        } else {
          // Spin finished — award the prize
          button.dataset.wheelMode = "done";
          finishThanksgivingWheelSpin(button, wheelDisc, resultNote, prize);
        }
      };
      draw();
    }

    async function finishThanksgivingWheelSpin(button, wheelDisc, resultNote, prize) {
      const user = auth.currentUser;
      if (!user || !prize) return;
      try {
        const [turkeysSnap, pendingSnap] = await Promise.all([
          db.ref("users/" + user.uid + "/thanksgivingTurkeys").once("value"),
          db.ref("users/" + user.uid + "/thanksgivingWheelPending").once("value")
        ]);
        const turkeys = turkeysSnap.val() || {};
        const alreadyOwned = turkeys[prize.key] === true;
        const updates = {};
        updates["users/" + user.uid + "/thanksgivingWheelPending"] = null;
        updates["users/" + user.uid + "/thanksgivingWheelLastSpin"] = Date.now();
        updates["users/" + user.uid + "/thanksgivingWheelLastResult"] = prize.key;
        if (!alreadyOwned) {
          updates["users/" + user.uid + "/thanksgivingTurkeys/" + prize.key] = true;
        }
        await db.ref().update(updates);
        const resultMessage = alreadyOwned
          ? "The wheel landed on " + prize.label + ", but you already own it."
          : "The wheel landed on " + prize.label + "! It has been added to your turkey collection.";
        if (prize.key === "golden") await grantGoldenTurkeyBadge(user.uid);
        if (resultNote && resultNote.isConnected) resultNote.textContent = resultMessage;
        alert(resultMessage);
        await renderThanksgivingMarketPanel();
      } catch (err) {
        console.error("Thanksgiving wheel finish failed:", err);
        alert("Couldn't save your wheel result: " + (err.message || err.code || "unknown error"));
      }
    }

    function makeThanksgivingTurkeyArt(key, size) {
      const turkey = THANKSGIVING_TURKEYS.find(item => item.key === key);
      const image = document.createElement("img");
      image.alt = turkey ? turkey.label : "Turkey";
      image.style.cssText = "display:block;width:" + size + "px;height:" + size + "px;object-fit:contain;";
      setTurkeyImageSource(image, key, () => {
        const fallback = document.createElement("div");
        fallback.textContent = turkey ? turkey.emoji : "🦃";
        fallback.setAttribute("aria-label", turkey ? turkey.label : "Turkey");
        fallback.style.cssText = "display:flex;align-items:center;justify-content:center;width:" + size + "px;height:" + size + "px;font-size:" + Math.max(28, Math.round(size * 0.72)) + "px;";
        image.replaceWith(fallback);
      });
      return image;
    }

    async function startThanksgivingWheel(button, wheelDisc, resultNote) {
      const user = auth.currentUser;
      if (!user || !thanksgivingEventEnabled || currentChannel !== "market") return;
      if (button) button.disabled = true;
      try {
        const [tokensSnap, pendingSnap] = await Promise.all([
          db.ref("users/" + user.uid + "/tokens").once("value"),
          db.ref("users/" + user.uid + "/thanksgivingWheelPending").once("value")
        ]);
        const existingPending = pendingSnap.val();
        if (existingPending && existingPending.prizeKey) {
          activateThanksgivingWheel(button, wheelDisc, resultNote, existingPending);
          return;
        }
        const balance = Math.max(0, Number(tokensSnap.val() || 0));
        if (balance < THANKSGIVING_WHEEL_COST) {
          throw new Error("You need " + THANKSGIVING_WHEEL_COST.toLocaleString() + " tokens to start the turkey challenge.");
        }
        const prize = pickWeightedThanksgivingTurkey();
        const targetRotation = getThanksgivingTargetRotation(prize);
        const startedAt = Date.now();
        const updates = {};
        updates["users/" + user.uid + "/tokens"] = balance - THANKSGIVING_WHEEL_COST;
        updates["users/" + user.uid + "/thanksgivingWheelPending"] = { startedAt, prizeKey: prize.key, targetRotation };
        await db.ref().update(updates);
        activateThanksgivingWheel(button, wheelDisc, resultNote, { startedAt, prizeKey: prize.key, targetRotation });
      } catch (err) {
        console.error("Thanksgiving wheel start failed:", err);
        alert(err.message || ("Couldn't start the turkey challenge: " + (err.code || "unknown error")));
        if (button && button.isConnected) {
          button.disabled = false;
          button.dataset.wheelMode = "ready";
          button.textContent = "SPIN WHEEL (300 tokens)";
        }
      }
    }

    async function stopThanksgivingWheel(button, wheelDisc, resultNote) {
      const user = auth.currentUser;
      if (!user || !thanksgivingEventEnabled || currentChannel !== "market" || !button) return;
      const startedAt = Number(button.dataset.wheelStartedAt || 0);
      const elapsed = Date.now() - startedAt;
      if (!startedAt || elapsed < THANKSGIVING_WHEEL_MIN_SPIN) return;
      button.disabled = true;
      try {
        const rotation = getThanksgivingWheelRotation(startedAt);
        const prize = getThanksgivingWheelPrize(rotation);
        const [turkeysSnap, pendingSnap] = await Promise.all([
          db.ref("users/" + user.uid + "/thanksgivingTurkeys").once("value"),
          db.ref("users/" + user.uid + "/thanksgivingWheelPending").once("value")
        ]);
        const pending = pendingSnap.val();
        if (!pending || Number(pending.startedAt) !== startedAt) {
          throw new Error("This wheel challenge is no longer active. Refresh the Market and try again.");
        }
        const ownedTurkeys = turkeysSnap.val() || {};
        const alreadyOwned = ownedTurkeys[prize.key] === true;
        const now = Date.now();
        const updates = {};
        updates["users/" + user.uid + "/thanksgivingWheelLastSpin"] = now;
        updates["users/" + user.uid + "/thanksgivingWheelLastResult"] = prize.key;
        updates["users/" + user.uid + "/thanksgivingWheelPending"] = null;
        if (!alreadyOwned) updates["users/" + user.uid + "/thanksgivingTurkeys/" + prize.key] = true;
        await db.ref().update(updates);
        button.dataset.wheelMode = "stopped";
        if (button._thanksgivingWheelFrame) cancelAnimationFrame(button._thanksgivingWheelFrame);
        if (wheelDisc) wheelDisc.style.transform = "rotate(" + rotation + "deg)";
        const resultMessage = alreadyOwned
          ? "You stopped on " + prize.label + " again. You already own this collectible, but the 300-token entry was used."
          : "You stopped on " + prize.label + "! It has been added to your turkey collection.";
        if (prize.key === "golden") await grantGoldenTurkeyBadge(user.uid);
        if (resultNote && resultNote.isConnected) resultNote.textContent = resultMessage;
        alert(resultMessage);
        await renderThanksgivingMarketPanel();
      } catch (err) {
        console.error("Thanksgiving wheel stop failed:", err);
        alert("Couldn't save your wheel result: " + (err.message || err.code || "unknown error"));
        if (button && button.isConnected) {
          button.disabled = false;
          button.dataset.wheelMode = "spinning";
        }
      }
    }

    async function handleThanksgivingWheelButton(button, wheelDisc, resultNote) {
      if (!button) return;
      if (button.dataset.wheelMode === "spinning" || button.dataset.wheelMode === "done") return;
      await startThanksgivingWheel(button, wheelDisc, resultNote);
    }

    async function unlockThanksgivingBadge() {
      const user = auth.currentUser;
      if (!user || !thanksgivingEventEnabled || currentChannel !== "market") return;
      try {
        const turkeysSnap = await db.ref("users/" + user.uid + "/thanksgivingTurkeys").once("value");
        const turkeys = turkeysSnap.val() || {};
        if (!THANKSGIVING_COLLECTION_KEYS.every(key => turkeys[key] === true)) throw new Error("You need the Baby Turkey, Turkey, and Giant Turkey first.");
        await db.ref("userBadges/" + user.uid + "/Thanksgiving").set(true);
        alert("Congratulations! You unlocked the Thanksgiving badge.");
        await renderThanksgivingMarketPanel();
      } catch (err) {
        console.error("Thanksgiving badge unlock failed:", err);
        alert("Couldn't unlock the Thanksgiving badge: " + (err.message || err.code || "unknown error"));
      }
    }

    async function renderThanksgivingMarketPanel() {
      if (currentChannel !== "market" || !auth.currentUser || !thanksgivingEventEnabled) return;
      const uid = auth.currentUser.uid;
      const requestId = (window.__chirpMarketRenderId = (window.__chirpMarketRenderId || 0) + 1);
      moderationPanel.replaceChildren();

      const heading = document.createElement("h2");
      heading.textContent = "Thanksgiving";
      heading.style.cssText = "margin:0 0 18px;color:#eee;font-size:20px;font-weight:650;letter-spacing:.1px;";
      const intro = document.createElement("p");
      intro.textContent = "";
      intro.style.display = "none";
      const balanceCard = document.createElement("section");
      balanceCard.style.cssText = "display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px 16px;margin:4px 0 18px;padding:12px 0;background:transparent;border:0;border-bottom:1px solid #292d32;border-radius:0;max-width:820px;";
      const balanceTitle = document.createElement("h3");
      balanceTitle.textContent = "Loading your tokens…";
      balanceTitle.style.cssText = "margin:0;color:#eee;font-size:16px;font-weight:600;";
      const balanceHint = document.createElement("p");
      balanceHint.textContent = "Daily claim available every 24h.";
      balanceHint.style.cssText = "margin:3px 0 0;color:#777;font-size:12px;";
      balanceCard.append(balanceTitle, balanceHint);

      const wheelSection = document.createElement("section");
      wheelSection.style.cssText = "display:flex;flex-wrap:wrap;align-items:center;gap:20px;max-width:820px;margin:12px 0;padding:16px;background:#1a1a1a;border:1px solid #222;border-radius:8px;";
      const wheelColumn = document.createElement("div");
      wheelColumn.style.cssText = "display:flex;flex-direction:column;align-items:center;gap:12px;";
      const pointer = document.createElement("div");
      pointer.textContent = "▼";
      pointer.style.cssText = "height:14px;margin-bottom:-12px;z-index:2;color:#eee;font-size:18px;";
      const wheelDisc = document.createElement("div");
      wheelDisc.style.cssText = "width:210px;height:210px;max-width:60vw;max-height:60vw;border:4px solid #333;border-radius:50%;box-shadow:0 2px 8px #0006;background:conic-gradient(from 0deg,#5a4a32 0deg 288deg,#6b5340 288deg 342deg,#4a5560 342deg 356.4deg,#8a7a40 356.4deg 360deg);display:flex;align-items:center;justify-content:center;will-change:transform;transform:rotate(" + THANKSGIVING_WHEEL_START_ANGLE + "deg);";
      const wheelCenter = document.createElement("div");
      wheelCenter.textContent = "🦃";
      wheelCenter.style.cssText = "display:flex;align-items:center;justify-content:center;width:54px;height:54px;border-radius:50%;background:#111;border:2px solid #333;font-size:28px;";
      wheelDisc.appendChild(wheelCenter);
      const resultNote = document.createElement("p");
      resultNote.style.cssText = "min-height:28px;max-width:260px;margin:0;color:#aaa;font-size:12px;line-height:1.35;text-align:center;";
      wheelColumn.append(pointer, wheelDisc, resultNote);
      const wheelInfo = document.createElement("div");
      wheelInfo.style.cssText = "flex:1;min-width:220px;display:flex;flex-direction:column;gap:10px;";
      const wheelTitle = document.createElement("h3");
      wheelTitle.textContent = "Wheel";
      wheelTitle.style.cssText = "margin:0;color:#eee;font-size:16px;font-weight:600;";
      const wheelHint = document.createElement("p");
      wheelHint.textContent = "300 tokens. Random result.";
      wheelHint.style.cssText = "margin:0;color:#888;font-size:12px;";
      const odds = document.createElement("div");
      odds.style.cssText = "display:grid;gap:7px;";
      const oddsColors = { baby: "#6b5a40", regular: "#6b5340", giant: "#5a6570", golden: "#8a7a40" };
      THANKSGIVING_TURKEYS.forEach(turkey => {
        const line = document.createElement("div");
        line.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:12px;color:#ccc;font-size:13px;";
        const name = document.createElement("span");
        name.style.cssText = "display:flex;align-items:center;gap:8px;";
        const dot = document.createElement("span");
        dot.style.cssText = "display:inline-block;width:10px;height:10px;border-radius:50%;background:" + oddsColors[turkey.key] + ";";
        name.append(dot, document.createTextNode(turkey.label));
        const percentage = document.createElement("strong");
        percentage.textContent = turkey.segmentPercent + "%";
        line.append(name, percentage);
        odds.appendChild(line);
      });
      const spinButton = document.createElement("button");
      spinButton.type = "button";
      spinButton.disabled = true;
      spinButton.textContent = "Loading token balance…";
      spinButton.style.cssText = "border:0;border-radius:6px;padding:10px 16px;background:#fff;color:#111;font-weight:600;font-size:14px;cursor:pointer;align-self:flex-start;";
      spinButton.addEventListener("click", () => handleThanksgivingWheelButton(spinButton, wheelDisc, resultNote));
      wheelInfo.append(wheelTitle, wheelHint, odds, spinButton);
      wheelSection.append(wheelColumn, wheelInfo);

      const shopHeading = document.createElement("h3");
      shopHeading.textContent = "Collectibles";
      shopHeading.style.cssText = "margin:24px 0 4px;color:#eee;font-size:16px;font-weight:600;";
      const shopHint = document.createElement("p");
      shopHint.textContent = "All turkeys can be collected from the wheel.";
      shopHint.style.cssText = "max-width:820px;margin:0 0 14px;color:#777;font-size:12px;";
      const turkeyGrid = document.createElement("div");
      turkeyGrid.style.cssText = "display:grid;grid-template-columns:repeat(auto-fit,minmax(135px,1fr));gap:10px;max-width:820px;";
      const badgeCard = document.createElement("section");
      badgeCard.style.cssText = "margin:24px 0 20px;padding:14px 0 0;max-width:820px;background:transparent;border:0;border-top:1px solid #292d32;border-radius:0;";

      moderationPanel.append(heading, intro, balanceCard, wheelSection, shopHeading, shopHint, turkeyGrid, badgeCard);

      let tokensSnap, turkeysSnap, badgeSnap, pendingSnap;
      try {
        [tokensSnap, turkeysSnap, badgeSnap, pendingSnap] = await Promise.all([
          db.ref("users/" + uid + "/tokens").once("value"),
          db.ref("users/" + uid + "/thanksgivingTurkeys").once("value"),
          db.ref("userBadges/" + uid + "/Thanksgiving").once("value"),
          db.ref("users/" + uid + "/thanksgivingWheelPending").once("value")
        ]);
      } catch (err) {
        console.error("Thanksgiving Market data could not be loaded:", err);
        balanceTitle.textContent = "Your token balance could not be loaded.";
        resultNote.textContent = "The wheel is displayed, but Firebase did not allow the market data to load. Check the browser console for the exact Firebase error.";
        spinButton.textContent = "Market data unavailable";
        return;
      }
      if (requestId !== window.__chirpMarketRenderId || currentChannel !== "market" || !moderationPanel.isConnected) return;

      const balance = Math.max(0, Number(tokensSnap.val() || 0));
      const turkeys = turkeysSnap.val() || {};
      const badgeValue = badgeSnap.val();
      const badgeOwned = badgeValue === true || badgeValue === "true" || badgeValue === 1;
      const pending = pendingSnap.val();
      balanceTitle.textContent = "Your tokens: " + formatThanksgivingTokens(balance);

      turkeyGrid.replaceChildren();
      THANKSGIVING_TURKEYS.forEach(turkey => {
        const owned = turkeys[turkey.key] === true;
        const card = document.createElement("section");
        card.style.cssText = "display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:10px 8px;background:transparent;border:1px solid transparent;border-radius:8px;min-height:145px;text-align:center;";
        card.appendChild(makeThanksgivingTurkeyArt(turkey.key, 76));
        const title = document.createElement("strong");
        title.textContent = turkey.label;
        title.style.cssText = "color:#e5e7eb;font-size:14px;font-weight:600;";
        const status = document.createElement("span");
        status.textContent = owned ? "Owned" : "Win on wheel";
        status.style.cssText = "color:" + (owned ? "#8bd450" : "#777f89") + ";font-size:12px;";
        card.append(title, status);
        turkeyGrid.appendChild(card);
      });

      const allCollectionOwned = THANKSGIVING_COLLECTION_KEYS.every(key => turkeys[key] === true);
      const badgeTitle = document.createElement("h3");
      badgeTitle.textContent = "Thanksgiving Badge";
      badgeTitle.style.cssText = "margin:0 0 5px;color:#eee;font-size:15px;font-weight:600;";
      const badgeHint = document.createElement("p");
      badgeHint.textContent = badgeOwned ? "Unlocked." : (allCollectionOwned ? "Ready to unlock." : "Collect Baby, Turkey, and Giant.");
      badgeHint.style.cssText = "margin:0 0 10px;color:#777;font-size:12px;";
      const unlock = document.createElement("button");
      unlock.type = "button";
      unlock.textContent = badgeOwned ? "Badge unlocked" : "Unlock Thanksgiving Badge";
      unlock.disabled = badgeOwned || !allCollectionOwned;
      unlock.style.cssText = "border:0;border-radius:6px;padding:8px 14px;background:" + (unlock.disabled ? "#333" : "#fff") + ";color:" + (unlock.disabled ? "#888" : "#111") + ";font-weight:600;font-size:13px;cursor:" + (unlock.disabled ? "not-allowed" : "pointer") + ";";
      unlock.addEventListener("click", unlockThanksgivingBadge);
      badgeCard.append(badgeTitle, badgeHint, unlock);

      if (pending && pending.prizeKey) {
        activateThanksgivingWheel(spinButton, wheelDisc, resultNote, pending);
      } else {
        spinButton.disabled = balance < THANKSGIVING_WHEEL_COST;
        spinButton.textContent = spinButton.disabled ? "Need 300 tokens to spin" : "SPIN WHEEL (300 tokens)";
        spinButton.style.opacity = spinButton.disabled ? ".55" : "1";
        spinButton.style.cursor = spinButton.disabled ? "not-allowed" : "pointer";
        if (spinButton.disabled) resultNote.textContent = "Earn more tokens from your daily profile reward, then come back to play.";
      }
    }


    const CHRISTMAS_WHEEL_START_ANGLE = 250;
    const CHRISTMAS_WHEEL_SPIN_DURATION = 4500;
    const CHRISTMAS_WHEEL_EXTRA_TURNS = 6;

    function pickWeightedChristmasCollectible() {
      const total = CHRISTMAS_COLLECTIBLES.reduce((sum, t) => sum + t.segmentPercent, 0);
      let roll = Math.random() * total;
      for (const collectible of CHRISTMAS_COLLECTIBLES) {
        roll -= collectible.segmentPercent;
        if (roll <= 0) return collectible;
      }
      return CHRISTMAS_COLLECTIBLES[CHRISTMAS_COLLECTIBLES.length - 1];
    }

    function getChristmasSegmentRange(collectible) {
      let start = 0;
      for (const t of CHRISTMAS_COLLECTIBLES) {
        const span = t.segmentPercent * 3.6;
        if (t.key === collectible.key) return { start, end: start + span };
        start += span;
      }
      return { start: 0, end: 360 };
    }

    function getChristmasTargetRotation(prize) {
      const range = getChristmasSegmentRange(prize);
      const pointerAngle = range.start + Math.random() * (range.end - range.start);
      let rotation = (360 - pointerAngle) % 360;
      return rotation;
    }

    function activateChristmasWheel(button, wheelDisc, resultNote, pending) {
      if (!button || !wheelDisc || !pending) return;
      if (button._christmasWheelFrame) cancelAnimationFrame(button._christmasWheelFrame);
      button.dataset.wheelMode = "spinning";
      button.disabled = true;
      button.textContent = "Spinning…";
      button.style.opacity = ".75";
      button.style.cursor = "wait";
      const prize = CHRISTMAS_COLLECTIBLES.find(t => t.key === pending.prizeKey) || CHRISTMAS_COLLECTIBLES[0];
      const baseTarget = Number(pending.targetRotation) || getChristmasTargetRotation(prize);
      const startRotation = CHRISTMAS_WHEEL_START_ANGLE;
      const totalRotation = startRotation + (CHRISTMAS_WHEEL_EXTRA_TURNS * 360) + ((baseTarget - startRotation) % 360 + 360) % 360;
      const startTime = Date.now();
      const duration = CHRISTMAS_WHEEL_SPIN_DURATION;

      const easeOutCubic = t => 1 - Math.pow(1 - t, 3);

      const draw = () => {
        if (!button.isConnected || !wheelDisc.isConnected || button.dataset.wheelMode !== "spinning") return;
        const elapsed = Date.now() - startTime;
        const progress = Math.min(1, elapsed / duration);
        const eased = easeOutCubic(progress);
        const rotation = startRotation + (totalRotation - startRotation) * eased;
        wheelDisc.style.transform = "rotate(" + rotation + "deg)";
        if (resultNote && resultNote.isConnected) {
          resultNote.textContent = progress < 1 ? "Spinning the collectible wheel…" : "Landing on " + prize.label + "…";
        }
        if (progress < 1) {
          button._christmasWheelFrame = requestAnimationFrame(draw);
        } else {
          button.dataset.wheelMode = "done";
          finishChristmasWheelSpin(button, wheelDisc, resultNote, prize);
        }
      };
      draw();
    }

    async function finishChristmasWheelSpin(button, wheelDisc, resultNote, prize) {
      const user = auth.currentUser;
      if (!user || !prize) return;
      try {
        const [collectiblesSnap, pendingSnap] = await Promise.all([
          db.ref("users/" + user.uid + "/christmasCollectibles").once("value"),
          db.ref("users/" + user.uid + "/christmasWheelPending").once("value")
        ]);
        const collectibles = collectiblesSnap.val() || {};
        const alreadyOwned = collectibles[prize.key] === true;
        const updates = {};
        updates["users/" + user.uid + "/christmasWheelPending"] = null;
        updates["users/" + user.uid + "/christmasWheelLastSpin"] = Date.now();
        updates["users/" + user.uid + "/christmasWheelLastResult"] = prize.key;
        if (!alreadyOwned) {
          updates["users/" + user.uid + "/christmasCollectibles/" + prize.key] = true;
        }
        await db.ref().update(updates);
        const resultMessage = alreadyOwned
          ? "The wheel landed on " + prize.label + ", but you already own it."
          : "The wheel landed on " + prize.label + "! It has been added to your collectible collection.";
        if (prize.key === "golden") await grantGoldenSantaBadge(user.uid);
        if (resultNote && resultNote.isConnected) resultNote.textContent = resultMessage;
        alert(resultMessage);
        await renderChristmasMarketPanel();
      } catch (err) {
        console.error("Christmas wheel finish failed:", err);
        alert("Couldn't save your wheel result: " + (err.message || err.code || "unknown error"));
      }
    }

    function makeChristmasCollectibleArt(key, size) {
      const collectible = CHRISTMAS_COLLECTIBLES.find(item => item.key === key);
      const image = document.createElement("img");
      image.alt = collectible ? collectible.label : "Collectible";
      image.style.cssText = "display:block;width:" + size + "px;height:" + size + "px;object-fit:contain;";
      setChristmasImageSource(image, key, () => {
        const fallback = document.createElement("div");
        fallback.textContent = collectible ? collectible.emoji : "🎅";
        fallback.setAttribute("aria-label", collectible ? collectible.label : "Collectible");
        fallback.style.cssText = "display:flex;align-items:center;justify-content:center;width:" + size + "px;height:" + size + "px;font-size:" + Math.max(28, Math.round(size * 0.72)) + "px;";
        image.replaceWith(fallback);
      });
      return image;
    }

    async function startChristmasWheel(button, wheelDisc, resultNote) {
      const user = auth.currentUser;
      if (!user || !christmasEventEnabled || currentChannel !== "market") return;
      if (button) button.disabled = true;
      try {
        const [tokensSnap, pendingSnap] = await Promise.all([
          db.ref("users/" + user.uid + "/tokens").once("value"),
          db.ref("users/" + user.uid + "/christmasWheelPending").once("value")
        ]);
        const existingPending = pendingSnap.val();
        if (existingPending && existingPending.prizeKey) {
          activateChristmasWheel(button, wheelDisc, resultNote, existingPending);
          return;
        }
        const balance = Math.max(0, Number(tokensSnap.val() || 0));
        if (balance < CHRISTMAS_WHEEL_COST) {
          throw new Error("You need " + CHRISTMAS_WHEEL_COST.toLocaleString() + " tokens to start the collectible challenge.");
        }
        const prize = pickWeightedChristmasCollectible();
        const targetRotation = getChristmasTargetRotation(prize);
        const startedAt = Date.now();
        const updates = {};
        updates["users/" + user.uid + "/tokens"] = balance - CHRISTMAS_WHEEL_COST;
        updates["users/" + user.uid + "/christmasWheelPending"] = { startedAt, prizeKey: prize.key, targetRotation };
        await db.ref().update(updates);
        activateChristmasWheel(button, wheelDisc, resultNote, { startedAt, prizeKey: prize.key, targetRotation });
      } catch (err) {
        console.error("Christmas wheel start failed:", err);
        alert(err.message || ("Couldn't start the collectible challenge: " + (err.code || "unknown error")));
        if (button && button.isConnected) {
          button.disabled = false;
          button.dataset.wheelMode = "ready";
          button.textContent = "SPIN WHEEL (300 tokens)";
        }
      }
    }

    async function handleChristmasWheelButton(button, wheelDisc, resultNote) {
      if (!button) return;
      if (button.dataset.wheelMode === "spinning" || button.dataset.wheelMode === "done") return;
      await startChristmasWheel(button, wheelDisc, resultNote);
    }

    async function unlockChristmasBadge() {
      const user = auth.currentUser;
      if (!user || !christmasEventEnabled || currentChannel !== "market") return;
      try {
        const collectiblesSnap = await db.ref("users/" + user.uid + "/christmasCollectibles").once("value");
        const collectibles = collectiblesSnap.val() || {};
        if (!CHRISTMAS_COLLECTION_KEYS.every(key => collectibles[key] === true)) throw new Error("You need the Elf, Christmas Tree, and Santa first.");
        await db.ref("userBadges/" + user.uid + "/Christmas").set(true);
        alert("Congratulations! You unlocked the Christmas badge.");
        await renderChristmasMarketPanel();
      } catch (err) {
        console.error("Christmas badge unlock failed:", err);
        alert("Couldn't unlock the Christmas badge: " + (err.message || err.code || "unknown error"));
      }
    }

    async function renderChristmasMarketPanel() {
      if (currentChannel !== "market" || !auth.currentUser || !christmasEventEnabled) return;
      const uid = auth.currentUser.uid;
      const requestId = (window.__chirpMarketRenderId = (window.__chirpMarketRenderId || 0) + 1);
      moderationPanel.replaceChildren();

      const heading = document.createElement("h2");
      heading.textContent = "Christmas";
      heading.style.cssText = "margin:0 0 18px;color:#eee;font-size:20px;font-weight:650;letter-spacing:.1px;";
      const intro = document.createElement("p");
      intro.textContent = "";
      intro.style.display = "none";
      const balanceCard = document.createElement("section");
      balanceCard.style.cssText = "display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px 16px;margin:4px 0 18px;padding:12px 0;background:transparent;border:0;border-bottom:1px solid #292d32;border-radius:0;max-width:820px;";
      const balanceTitle = document.createElement("h3");
      balanceTitle.textContent = "Loading your tokens…";
      balanceTitle.style.cssText = "margin:0;color:#eee;font-size:16px;font-weight:600;";
      const balanceHint = document.createElement("p");
      balanceHint.textContent = "Daily claim available every 24h.";
      balanceHint.style.cssText = "margin:3px 0 0;color:#777;font-size:12px;";
      balanceCard.append(balanceTitle, balanceHint);

      const wheelSection = document.createElement("section");
      wheelSection.style.cssText = "display:flex;flex-wrap:wrap;align-items:center;gap:20px;max-width:820px;margin:12px 0;padding:16px;background:#1a1a1a;border:1px solid #222;border-radius:8px;";
      const wheelColumn = document.createElement("div");
      wheelColumn.style.cssText = "display:flex;flex-direction:column;align-items:center;gap:12px;";
      const pointer = document.createElement("div");
      pointer.textContent = "▼";
      pointer.style.cssText = "height:14px;margin-bottom:-12px;z-index:2;color:#eee;font-size:18px;";
      const wheelDisc = document.createElement("div");
      wheelDisc.style.cssText = "width:210px;height:210px;max-width:60vw;max-height:60vw;border:4px solid #333;border-radius:50%;box-shadow:0 2px 8px #0006;background:conic-gradient(from 0deg,#2b8a57 0deg 288deg,#287c4e 288deg 342deg,#b84040 342deg 356.4deg,#c69a35 356.4deg 360deg);display:flex;align-items:center;justify-content:center;will-change:transform;transform:rotate(" + CHRISTMAS_WHEEL_START_ANGLE + "deg);";
      const wheelCenter = document.createElement("div");
      wheelCenter.textContent = "🎅";
      wheelCenter.style.cssText = "display:flex;align-items:center;justify-content:center;width:54px;height:54px;border-radius:50%;background:#111;border:2px solid #333;font-size:28px;";
      wheelDisc.appendChild(wheelCenter);
      const resultNote = document.createElement("p");
      resultNote.style.cssText = "min-height:28px;max-width:260px;margin:0;color:#aaa;font-size:12px;line-height:1.35;text-align:center;";
      wheelColumn.append(pointer, wheelDisc, resultNote);
      const wheelInfo = document.createElement("div");
      wheelInfo.style.cssText = "flex:1;min-width:220px;display:flex;flex-direction:column;gap:10px;";
      const wheelTitle = document.createElement("h3");
      wheelTitle.textContent = "Wheel";
      wheelTitle.style.cssText = "margin:0;color:#eee;font-size:16px;font-weight:600;";
      const wheelHint = document.createElement("p");
      wheelHint.textContent = "300 tokens. Random result.";
      wheelHint.style.cssText = "margin:0;color:#888;font-size:12px;";
      const odds = document.createElement("div");
      odds.style.cssText = "display:grid;gap:7px;";
      const oddsColors = { elf: "#2b8a57", tree: "#287c4e", santa: "#b84040", golden: "#c69a35" };
      CHRISTMAS_COLLECTIBLES.forEach(collectible => {
        const line = document.createElement("div");
        line.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:12px;color:#ccc;font-size:13px;";
        const name = document.createElement("span");
        name.style.cssText = "display:flex;align-items:center;gap:8px;";
        const dot = document.createElement("span");
        dot.style.cssText = "display:inline-block;width:10px;height:10px;border-radius:50%;background:" + oddsColors[collectible.key] + ";";
        name.append(dot, document.createTextNode(collectible.label));
        const percentage = document.createElement("strong");
        percentage.textContent = collectible.segmentPercent + "%";
        line.append(name, percentage);
        odds.appendChild(line);
      });
      const spinButton = document.createElement("button");
      spinButton.type = "button";
      spinButton.disabled = true;
      spinButton.textContent = "Loading token balance…";
      spinButton.style.cssText = "border:0;border-radius:6px;padding:10px 16px;background:#fff;color:#111;font-weight:600;font-size:14px;cursor:pointer;align-self:flex-start;";
      spinButton.addEventListener("click", () => handleChristmasWheelButton(spinButton, wheelDisc, resultNote));
      wheelInfo.append(wheelTitle, wheelHint, odds, spinButton);
      wheelSection.append(wheelColumn, wheelInfo);

      const shopHeading = document.createElement("h3");
      shopHeading.textContent = "Collectibles";
      shopHeading.style.cssText = "margin:24px 0 4px;color:#eee;font-size:16px;font-weight:600;";
      const shopHint = document.createElement("p");
      shopHint.textContent = "Collect Elf, Christmas Tree, Santa, or the rare Golden Santa from the wheel.";
      shopHint.style.cssText = "max-width:820px;margin:0 0 14px;color:#777;font-size:12px;";
      const collectibleGrid = document.createElement("div");
      collectibleGrid.style.cssText = "display:grid;grid-template-columns:repeat(auto-fit,minmax(135px,1fr));gap:10px;max-width:820px;";
      const badgeCard = document.createElement("section");
      badgeCard.style.cssText = "margin:24px 0 20px;padding:14px 0 0;max-width:820px;background:transparent;border:0;border-top:1px solid #292d32;border-radius:0;";

      moderationPanel.append(heading, intro, balanceCard, wheelSection, shopHeading, shopHint, collectibleGrid, badgeCard);

      let tokensSnap, collectiblesSnap, badgeSnap, pendingSnap;
      try {
        [tokensSnap, collectiblesSnap, badgeSnap, pendingSnap] = await Promise.all([
          db.ref("users/" + uid + "/tokens").once("value"),
          db.ref("users/" + uid + "/christmasCollectibles").once("value"),
          db.ref("userBadges/" + uid + "/Christmas").once("value"),
          db.ref("users/" + uid + "/christmasWheelPending").once("value")
        ]);
      } catch (err) {
        console.error("Christmas Market data could not be loaded:", err);
        balanceTitle.textContent = "Your token balance could not be loaded.";
        resultNote.textContent = "The wheel is displayed, but Firebase did not allow the market data to load. Check the browser console for the exact Firebase error.";
        spinButton.textContent = "Market data unavailable";
        return;
      }
      if (requestId !== window.__chirpMarketRenderId || currentChannel !== "market" || !moderationPanel.isConnected) return;

      const balance = Math.max(0, Number(tokensSnap.val() || 0));
      const collectibles = collectiblesSnap.val() || {};
      const badgeValue = badgeSnap.val();
      const badgeOwned = badgeValue === true || badgeValue === "true" || badgeValue === 1;
      const pending = pendingSnap.val();
      balanceTitle.textContent = "Your tokens: " + formatChristmasTokens(balance);

      collectibleGrid.replaceChildren();
      CHRISTMAS_COLLECTIBLES.forEach(collectible => {
        const owned = collectibles[collectible.key] === true;
        const card = document.createElement("section");
        card.style.cssText = "display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:10px 8px;background:transparent;border:1px solid transparent;border-radius:8px;min-height:145px;text-align:center;";
        card.appendChild(makeChristmasCollectibleArt(collectible.key, 76));
        const title = document.createElement("strong");
        title.textContent = collectible.label;
        title.style.cssText = "color:#e5e7eb;font-size:14px;font-weight:600;";
        const status = document.createElement("span");
        status.textContent = owned ? "Owned" : "Win on wheel";
        status.style.cssText = "color:" + (owned ? "#8bd450" : "#777f89") + ";font-size:12px;";
        card.append(title, status);
        collectibleGrid.appendChild(card);
      });

      const allCollectionOwned = CHRISTMAS_COLLECTION_KEYS.every(key => collectibles[key] === true);
      const badgeTitle = document.createElement("h3");
      badgeTitle.textContent = "Christmas Badge";
      badgeTitle.style.cssText = "margin:0 0 5px;color:#eee;font-size:15px;font-weight:600;";
      const badgeHint = document.createElement("p");
      badgeHint.textContent = badgeOwned ? "Unlocked." : (allCollectionOwned ? "Ready to unlock." : "Collect Elf, Christmas Tree, and Santa.");
      badgeHint.style.cssText = "margin:0 0 10px;color:#777;font-size:12px;";
      const unlock = document.createElement("button");
      unlock.type = "button";
      unlock.textContent = badgeOwned ? "Badge unlocked" : "Unlock Christmas Badge";
      unlock.disabled = badgeOwned || !allCollectionOwned;
      unlock.style.cssText = "border:0;border-radius:6px;padding:8px 14px;background:" + (unlock.disabled ? "#333" : "#fff") + ";color:" + (unlock.disabled ? "#888" : "#111") + ";font-weight:600;font-size:13px;cursor:" + (unlock.disabled ? "not-allowed" : "pointer") + ";";
      unlock.addEventListener("click", unlockChristmasBadge);
      badgeCard.append(badgeTitle, badgeHint, unlock);

      if (pending && pending.prizeKey) {
        activateChristmasWheel(spinButton, wheelDisc, resultNote, pending);
      } else {
        spinButton.disabled = balance < CHRISTMAS_WHEEL_COST;
        spinButton.textContent = spinButton.disabled ? "Need 300 tokens to spin" : "SPIN WHEEL (300 tokens)";
        spinButton.style.opacity = spinButton.disabled ? ".55" : "1";
        spinButton.style.cursor = spinButton.disabled ? "not-allowed" : "pointer";
        if (spinButton.disabled) resultNote.textContent = "Claim your daily Christmas tokens on your profile, then come back to play.";
      }
    }

    async function seePrivateChannelAsAdmin(channelId) {
      const user = auth.currentUser;
      if (!user) return;
      if (!(await verifyFreshRole("admin"))) {
        alert("Only verified admins can temporarily view clans.");
        return;
      }

      const channelRef = db.ref("privateChannels/" + channelId);
      try {
        const channelSnap = await channelRef.once("value");
        const channelData = channelSnap.val();
        if (!channelData || typeof channelData !== "object") {
          alert("That clan no longer exists.");
          await renderModerationList();
          return;
        }

        const memberRef = channelRef.child("members/" + user.uid);
        const memberSnap = await memberRef.once("value");
        const alreadyMember = memberSnap.val() === true;
        if (!alreadyMember) {
          await memberRef.onDisconnect().remove();
          try {
            await memberRef.set(true);
            temporaryPrivateChannelAccess.add(channelId);
          } catch (err) {
            await memberRef.onDisconnect().cancel().catch(() => {});
            throw err;
          }
        }

        const confirmedSnap = await channelRef.once("value");
        const confirmed = confirmedSnap.val();
        if (!confirmed || !confirmed.members || confirmed.members[user.uid] !== true) {
          if (temporaryPrivateChannelAccess.has(channelId)) await releaseTemporaryChannelAccess(channelId);
          alert("Chirp couldn't confirm your channel access. Check your Firebase Realtime Database Rules.");
          return;
        }

        privateChannels[channelId] = confirmed;
        currentChannel = channelId;
        renderPrivateChannels();
        document.querySelectorAll(".channel").forEach(el => el.classList.toggle("active", el.dataset.channel === channelId));
        setCurrentChannelTitle("# " + (confirmed.name || "private"), confirmed);
        hideModerationPanel();
        showChatPanel();
        loadMessages();
        updateInviteButton();
        updateAdminTools();
      } catch (err) {
        console.error("Couldn't open private channel as admin:", err);
        alert("Couldn't access that clan: " + (err.code || err.message || "unknown error") + ". Make sure your Firebase rules allow a signed-in user to write their own membership at privateChannels/{channelId}/members/{yourUid}.");
      }
    }

    async function releaseTemporaryChannelAccess(channelId) {
      if (!temporaryPrivateChannelAccess.has(channelId)) return true;
      const user = auth.currentUser;
      if (!user) return false; 
      const memberRef = db.ref("privateChannels/" + channelId + "/members/" + user.uid);
      try {
        await memberRef.remove();
        await memberRef.onDisconnect().cancel().catch(() => {});
        temporaryPrivateChannelAccess.delete(channelId);
        delete privateChannels[channelId];
        renderPrivateChannels();
        return true;
      } catch (err) {
        console.warn("Could not remove temporary channel membership; onDisconnect cleanup is still scheduled.", err);
        return false;
      }
    }

    async function releaseAllTemporaryChannelAccess() {
      const ids = [...temporaryPrivateChannelAccess];
      for (const id of ids) await releaseTemporaryChannelAccess(id);
    }

    function watchPrivateChannels() {
      db.ref("channelNameStyles").on("value", snap => {
        channelNameStyles = snap.val() || {};
        Object.keys(privateChannels).forEach(id => {
          privateChannels[id].nameStyle = channelNameStyles[id] || null;
        });
        Object.values(clanByMemberUid).forEach(clans => clans.forEach(clan => { clan.nameStyle = channelNameStyles[clan.id] || null; }));
        refreshVisibleMessageClanLabels();
        renderPrivateChannels();
        if (privateChannels[currentChannel]) {
          const activeChannel = privateChannels[currentChannel];
          setCurrentChannelTitle("# " + (activeChannel.name || "private"), activeChannel);
        }
      });
      db.ref("privateChannels").on("value", (snap) => {
        const all = snap.val() || {};
        rebuildClanMemberLookup(all);
        const uid = auth.currentUser && auth.currentUser.uid;
        const wasViewingPrivateChannel = !!privateChannels[currentChannel];
        const nextChannels = {};
        Object.entries(all).forEach(([id, channel]) => {
          if (channel && channel.members && uid && channel.members[uid] === true) {
            nextChannels[id] = { ...channel, nameStyle: channelNameStyles[id] || null };
          }
        });
        privateChannels = nextChannels;
        renderPrivateChannels();
        if (privateChannels[currentChannel]) {
          const activeChannel = privateChannels[currentChannel];
          setCurrentChannelTitle("# " + (activeChannel.name || "private"), activeChannel);
          updateInviteButton();
        }

        if (wasViewingPrivateChannel && !privateChannels[currentChannel]) {
          const lostChannelId = currentChannel;
          if (temporaryPrivateChannelAccess.has(lostChannelId)) {
            temporaryPrivateChannelAccess.delete(lostChannelId);
            const uid = auth.currentUser && auth.currentUser.uid;
            if (uid) db.ref("privateChannels/" + lostChannelId + "/members/" + uid).onDisconnect().cancel().catch(() => {});
          }
          currentChannel = "general";
          document.querySelectorAll(".channel").forEach(el => el.classList.toggle("active", el.dataset.channel === "general"));
          document.getElementById("current-channel").textContent = "# general";
          showChatPanel();
          loadMessages();
        } else {
          if (privateChannels[currentChannel]) {
            const channel = privateChannels[currentChannel];
            setCurrentChannelTitle("# " + (channel.name || "private"), channel);
          }
          syncMessageComposerState();
          updateInviteButton();
        }
      });
    }

    function stopLeaderboardWatcher() {
      if (leaderboardRef && leaderboardHandler) leaderboardRef.off("value", leaderboardHandler);
      leaderboardRef = null;
      leaderboardHandler = null;
    }

    function getLevelInfo(totalXp) {
      const total = Math.max(0, Math.floor(Number(totalXp) || 0));
      let remaining = total;
      let level = 0;
      let needed = 100;
      while (remaining >= needed && level < 1000) {
        remaining -= needed;
        level += 1;
        needed = 100 + level * 50;
      }
      return { level, totalXp: total, currentXp: remaining, neededXp: needed, progress: Math.max(0, Math.min(100, Math.floor((remaining / needed) * 100))) };
    }

    async function awardChatXP(uid, channel, messageId) {
      if (!uid || !channel || !messageId || !auth.currentUser || auth.currentUser.uid !== uid) return false;
      if (channel === "leaks" || channel === "market" || channel === "moderation" || channel === "leaderboard" || channel === "clans") return false;
      const result = await db.ref("levels/" + uid).transaction(current => {
        const awardTime = Date.now();
        const awardRecord = { lastXpAt: awardTime, lastMessageId: String(messageId), lastMessageChannel: String(channel) };
        if (!current) return Object.assign({ xp: CHAT_XP_PER_AWARD }, awardRecord);
        const currentXp = Number(current.xp);
        const lastXpAt = Number(current.lastXpAt);
        if (!Number.isFinite(currentXp) || !Number.isFinite(lastXpAt) || awardTime - lastXpAt < CHAT_XP_COOLDOWN) return;
        return Object.assign({ xp: currentXp + CHAT_XP_PER_AWARD }, awardRecord);
      }, undefined, false);
      return !!result.committed;
    }

    function showLeaderboardPanel() {
      if (messagesRef) messagesRef.off();
      stopLeaderboardWatcher();
      stopClansWatcher();
      profilePanel.classList.remove("active", "editing");
      moderationPanel.classList.remove("active");
      moderationPanel.innerHTML = "";
      messagesDiv.classList.remove("hidden");
      messagesDiv.replaceChildren();
      messageForm.classList.add("hidden");
      syncMessageComposerState();

      const wrap = document.createElement("div");
      wrap.style.cssText = "width:min(680px,100%);margin:0 auto;padding:8px 4px 20px;color:#eef1f5;";
      const title = document.createElement("h2");
      title.textContent = "Leaderboard";
      title.style.cssText = "margin:0 0 12px;font-size:20px;font-weight:700;color:#fff;";
      const list = document.createElement("div");
      list.style.cssText = "display:flex;flex-direction:column;";
      wrap.append(title, list);
      messagesDiv.appendChild(wrap);

      const render = async snapshot => {
        if (currentChannel !== "leaderboard" || !wrap.isConnected) return;
        const records = Object.entries(snapshot.val() || {})
          .map(([uid, record]) => ({ uid, xp: Math.max(0, Math.floor(Number(record && record.xp) || 0)) }))
          .filter(record => record.xp > 0)
          .sort((a, b) => b.xp - a.xp || a.uid.localeCompare(b.uid))
          .slice(0, 10);
        let userRecords = usersCache || {};
        try {
          const usersSnapshot = await db.ref("users").once("value");
          userRecords = usersSnapshot.val() || userRecords;
        } catch (error) {
          console.warn("Leaderboard names could not be loaded:", error);
        }
        if (currentChannel !== "leaderboard" || !wrap.isConnected) return;
        list.replaceChildren();
        if (!records.length) {
          const empty = document.createElement("div");
          empty.textContent = "No levels yet.";
          empty.style.cssText = "padding:12px 0;color:#919baa;font-size:13px;";
          list.appendChild(empty);
          return;
        }
        records.forEach((record, index) => {
          const info = getLevelInfo(record.xp);
          const userRecord = userRecords[record.uid] || {};
          const row = document.createElement("div");
          row.style.cssText = "display:flex;align-items:center;gap:12px;padding:9px 2px;border-bottom:1px solid #2a333f;";
          const rank = document.createElement("span");
          rank.textContent = String(index + 1) + ".";
          rank.style.cssText = "width:22px;flex:0 0 22px;color:#8994a3;font-size:13px;font-weight:600;";
          const name = document.createElement("span");
          name.textContent = displayNameFromUser(userRecord, record.uid);
          name.style.cssText = "flex:1;min-width:0;color:#f2f4f7;font-size:14px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;";
          const level = document.createElement("span");
          level.textContent = "Level " + info.level;
          level.style.cssText = "flex:0 0 auto;color:#aab5c3;font-size:13px;";
          row.append(rank, name, level);
          list.appendChild(row);
        });
      };

      leaderboardRef = db.ref("levels").orderByChild("xp").limitToLast(10);
      leaderboardHandler = snapshot => { render(snapshot).catch(error => console.error("Leaderboard could not be rendered:", error)); };
      leaderboardRef.on("value", leaderboardHandler, error => {
        list.replaceChildren();
        const failure = document.createElement("div");
        failure.textContent = "The leaderboard couldn't load. Check the Firebase levels read permission.";
        failure.style.cssText = "padding:12px 0;color:#e6a1a1;font-size:13px;";
        list.appendChild(failure);
        console.error("Leaderboard listener failed:", error);
      });
    }

    function stopClansWatcher() {
      if (clansChannelsRef && clansChannelsHandler) clansChannelsRef.off("value", clansChannelsHandler);
      if (clansLevelsRef && clansLevelsHandler) clansLevelsRef.off("value", clansLevelsHandler);
      clansChannelsRef = null;
      clansChannelsHandler = null;
      clansLevelsRef = null;
      clansLevelsHandler = null;
    }

    function showClansPanel() {
      if (messagesRef) messagesRef.off();
      stopLeaderboardWatcher();
      stopClansWatcher();
      profilePanel.classList.remove("active", "editing");
      moderationPanel.classList.remove("active");
      moderationPanel.innerHTML = "";
      messagesDiv.classList.remove("hidden");
      messagesDiv.replaceChildren();
      messageForm.classList.add("hidden");
      syncMessageComposerState();

      const wrap = document.createElement("div");
      wrap.style.cssText = "width:min(680px,100%);margin:0 auto;padding:8px 4px 20px;color:#eef1f5;";
      const title = document.createElement("h2");
      title.textContent = "Top Clans";
      title.style.cssText = "margin:0 0 5px;font-size:20px;font-weight:700;color:#fff;";
      const subtitle = document.createElement("p");
      subtitle.textContent = "Clan XP is the combined XP earned by every member of a clan.";
      subtitle.style.cssText = "margin:0 0 14px;color:#929baa;font-size:12px;line-height:1.4;";
      const list = document.createElement("div");
      list.style.cssText = "display:flex;flex-direction:column;";
      wrap.append(title, subtitle, list);
      messagesDiv.appendChild(wrap);

      let allClans = {};
      let allLevels = {};
      let renderVersion = 0;
      const render = async () => {
        const version = ++renderVersion;
        if (currentChannel !== "clans" || !wrap.isConnected) return;
        const ranked = Object.entries(allClans)
          .filter(([, clan]) => clan && typeof clan === "object")
          .map(([id, clan]) => {
            const members = Object.entries(clan.members || {}).filter(([, active]) => active === true).map(([uid]) => uid);
            const xp = members.reduce((total, uid) => total + Math.max(0, Math.floor(Number(allLevels[uid] && allLevels[uid].xp) || 0)), 0);
            return { id, clan, members, xp };
          })
          .sort((a, b) => b.xp - a.xp || String(a.clan.name || a.id).localeCompare(String(b.clan.name || b.id)))
          .slice(0, 5);
        let userRecords = usersCache || {};
        try {
          const usersSnapshot = await db.ref("users").once("value");
          userRecords = usersSnapshot.val() || userRecords;
        } catch (error) {
          console.warn("Clan leader names could not be loaded:", error);
        }
        if (version !== renderVersion || currentChannel !== "clans" || !wrap.isConnected) return;
        list.replaceChildren();
        if (!ranked.length) {
          const empty = document.createElement("div");
          empty.textContent = "No clans have been created yet.";
          empty.style.cssText = "padding:12px 0;color:#919baa;font-size:13px;";
          list.appendChild(empty);
          return;
        }
        ranked.forEach((entry, index) => {
          const row = document.createElement("div");
          row.style.cssText = "display:flex;align-items:center;gap:12px;padding:12px 2px;border-bottom:1px solid #2a333f;";
          const rank = document.createElement("span");
          rank.textContent = String(index + 1) + ".";
          rank.style.cssText = "width:22px;flex:0 0 22px;color:#8994a3;font-size:14px;font-weight:700;";
          const details = document.createElement("div");
          details.style.cssText = "flex:1;min-width:0;display:flex;flex-direction:column;gap:3px;";
          const name = document.createElement("strong");
          name.textContent = String(entry.clan.name || "Unnamed clan");
          name.style.cssText = "color:#f2f4f7;font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;";
          const leaderRecord = entry.clan.owner && userRecords[entry.clan.owner] ? userRecords[entry.clan.owner] : null;
          const leader = document.createElement("span");
          leader.textContent = "Leader: " + (leaderRecord ? displayNameFromUser(leaderRecord, entry.clan.owner) : "unknown") + " · " + entry.members.length + (entry.members.length === 1 ? " member" : " members");
          leader.style.cssText = "color:#929baa;font-size:12px;";
          details.append(name, leader);
          const xp = document.createElement("span");
          xp.textContent = entry.xp.toLocaleString() + " XP";
          xp.style.cssText = "flex:0 0 auto;color:#d5dce6;font-size:13px;font-weight:700;font-variant-numeric:tabular-nums;";
          row.append(rank, details, xp);
          list.appendChild(row);
        });
      };

      clansChannelsRef = db.ref("privateChannels");
      clansChannelsHandler = snapshot => {
        allClans = snapshot.val() || {};
        render().catch(error => console.error("Clan leaderboard could not be rendered:", error));
      };
      clansLevelsRef = db.ref("levels");
      clansLevelsHandler = snapshot => {
        allLevels = snapshot.val() || {};
        render().catch(error => console.error("Clan leaderboard could not be rendered:", error));
      };
      clansChannelsRef.on("value", clansChannelsHandler, error => {
        list.replaceChildren();
        const failure = document.createElement("div");
        failure.textContent = "The clan leaderboard couldn't load. Check the Firebase privateChannels read permission.";
        failure.style.cssText = "padding:12px 0;color:#e6a1a1;font-size:13px;";
        list.appendChild(failure);
        console.error("Clan list listener failed:", error);
      });
      clansLevelsRef.on("value", clansLevelsHandler, error => {
        list.replaceChildren();
        const failure = document.createElement("div");
        failure.textContent = "Clan XP couldn't load. Check the Firebase levels read permission.";
        failure.style.cssText = "padding:12px 0;color:#e6a1a1;font-size:13px;";
        list.appendChild(failure);
        console.error("Clan XP listener failed:", error);
      });
    }

    function showChatPanel() {
      stopLeaderboardWatcher();
      stopClansWatcher();
      profilePanel.classList.remove("active", "editing");
      moderationPanel.classList.remove("active");
      moderationPanel.innerHTML = "";
      messagesDiv.classList.remove("hidden");
      messageForm.classList.remove("hidden");
      syncMessageComposerState();
    }

    function showModerationPanel() {
      if (!currentUserIsAdmin && (!currentUserIsModerator || currentUserIsJuniorModerator)) {
        currentChannel = "general";
        document.querySelectorAll(".channel").forEach(el => el.classList.toggle("active", el.dataset.channel === "general"));
        showChatPanel();
        document.getElementById("current-channel").textContent = "# general";
        loadMessages();
        return;
      }
      messagesDiv.classList.add("hidden");
      messageForm.classList.add("hidden");
      profilePanel.classList.remove("active", "editing");
      moderationPanel.classList.add("active");
      syncMessageComposerState();
      renderModerationList();
    }

    function hideModerationPanel() {
      moderationPanel.classList.remove("active");
      moderationPanel.innerHTML = "";
    }

    function restorePreviousView() {
      profileRequestCounter += 1;
      document.querySelectorAll(".channel").forEach(el => {
        el.classList.toggle("active", el.dataset.channel === currentChannel);
      });
      if (currentChannel === "moderation") {
        document.getElementById("current-channel").textContent = "# moderation";
        showModerationPanel();
      } else if (currentChannel === "leaderboard") {
        document.getElementById("current-channel").textContent = "# Leaderboard";
        showLeaderboardPanel();
      } else if (currentChannel === "clans") {
        document.getElementById("current-channel").textContent = "# Clans";
        showClansPanel();
      } else if (currentChannel === "market") {
        document.getElementById("current-channel").textContent = "# market";
        showMarketPanel();
      } else {
        if (privateChannels[currentChannel]) {
          const channel = privateChannels[currentChannel];
          setCurrentChannelTitle("# " + (channel.name || "private"), channel);
        } else {
          document.getElementById("current-channel").textContent = currentChannel === "leaks" ? "# Leaks" : "# " + currentChannel;
        }
        showChatPanel();
        loadMessages();
      }
    }

    function makeReportModal(titleText) {
      document.getElementById("admin-report-modal")?.remove();
      const overlay = document.createElement("div");
      overlay.id = "admin-report-modal";
      overlay.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.78);z-index:12000;display:flex;align-items:center;justify-content:center;padding:16px;";
      const modal = document.createElement("section");
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.style.cssText = "background:#14171d;border:1px solid #303743;border-radius:12px;padding:20px;width:min(620px,100%);max-height:88vh;overflow-y:auto;box-shadow:0 14px 55px rgba(0,0,0,.55);color:#eee;";
      const header = document.createElement("div");
      header.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:16px;";
      const title = document.createElement("h2");
      title.textContent = titleText;
      title.style.cssText = "margin:0;font-size:19px;color:#f5f6f8;overflow-wrap:anywhere;";
      const close = document.createElement("button");
      close.type = "button";
      close.textContent = "Close";
      close.style.cssText = "border:1px solid #424956;border-radius:6px;padding:7px 10px;background:#242a33;color:#eee;cursor:pointer;flex:0 0 auto;";
      close.addEventListener("click", () => overlay.remove());
      header.append(title, close);
      modal.appendChild(header);
      overlay.appendChild(modal);
      overlay.addEventListener("click", event => { if (event.target === overlay) overlay.remove(); });
      document.body.appendChild(overlay);
      return { overlay, modal };
    }

    async function openAdminReportForm() {
      const currentAtOpen = auth.currentUser;
      if (!currentAtOpen) return;

      try {
        const activeSnap = await db.ref("activeReports/" + currentAtOpen.uid).once("value");
        const activeReportId = activeSnap.val();
        if (activeReportId) {
          const existingSnap = await db.ref("reportInbox/" + currentAtOpen.uid + "/" + activeReportId).once("value");
          const existing = existingSnap.val() || {};
          const { overlay, modal } = makeReportModal("Your active report");
          const message = document.createElement("p");
          message.style.cssText = "margin:0;color:#c4cad3;font-size:13px;line-height:1.6;overflow-wrap:anywhere;";
          const labels = { open: "Waiting for an admin", reviewed: "Under review", responded: "An admin has responded", completed: "Marked complete", dismissed: "Dismissed" };
          message.textContent = existing.status
            ? "You already have an active report. Status: " + (labels[existing.status] || existing.status) + ". You can send another report after this one is dismissed."
            : "You already have an active report awaiting review. You can send another after an admin dismisses it.";
          modal.appendChild(message);
          if (existing.adminResponse) {
            const response = document.createElement("p");
            response.style.cssText = "margin:12px 0 0;padding:10px 0 0;border-top:1px solid #303743;color:#a2f56a;font-size:13px;line-height:1.6;white-space:pre-wrap;overflow-wrap:anywhere;";
            response.textContent = "Admin response: " + String(existing.adminResponse);
            modal.appendChild(response);
          }
          return;
        }
      } catch (err) {
        console.error("Could not check active report:", err);
        alert("Couldn't check your report status. Publish the updated Firebase rules and try again.");
        return;
      }

      const { overlay, modal } = makeReportModal("Report a player");
      const intro = document.createElement("p");
      intro.textContent = "Enter the player's username. Reports are sent to the admin team for review. Please include specific, accurate details.";
      intro.style.cssText = "margin:0 0 14px;color:#aab1bc;font-size:13px;line-height:1.5;";
      const form = document.createElement("form");
      form.style.cssText = "display:grid;gap:12px;";
      const makeLabel = text => {
        const label = document.createElement("label");
        label.textContent = text;
        label.style.cssText = "display:grid;gap:7px;color:#c4cad3;font-size:13px;";
        return label;
      };
      const fieldStyle = "width:100%;padding:10px 11px;background:#0b0d11;border:1px solid #343b47;border-radius:6px;color:#f1f3f5;font:inherit;";
      const usernameLabel = makeLabel("Player username");
      const usernameInput = document.createElement("input");
      usernameInput.type = "text";
      usernameInput.name = "targetUsername";
      usernameInput.autocomplete = "off";
      usernameInput.maxLength = 64;
      usernameInput.required = true;
      usernameInput.placeholder = "Enter username (without @)";
      usernameInput.style.cssText = fieldStyle;
      usernameLabel.appendChild(usernameInput);
      const reasonLabel = makeLabel("Reason for report");
      const reason = document.createElement("select");
      reason.required = true;
      reason.style.cssText = fieldStyle;
      ["Harassment or abuse", "Threats or intimidation", "Spam or disruptive behavior", "Impersonation", "Inappropriate content", "Other"].forEach(text => {
        const option = document.createElement("option");
        option.value = text;
        option.textContent = text;
        reason.appendChild(option);
      });
      reasonLabel.appendChild(reason);
      const detailsLabel = makeLabel("What happened? (10–1000 characters)");
      const details = document.createElement("textarea");
      details.required = true;
      details.minLength = 10;
      details.maxLength = 1000;
      details.rows = 5;
      details.placeholder = "Describe what happened, and include relevant context…";
      details.style.cssText = fieldStyle + "min-height:110px;resize:vertical;";
      detailsLabel.appendChild(details);
      const status = document.createElement("div");
      status.setAttribute("aria-live", "polite");
      status.style.cssText = "min-height:18px;color:#a2f56a;font-size:12px;overflow-wrap:anywhere;";
      const actions = document.createElement("div");
      actions.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;align-items:center;";
      const submit = document.createElement("button");
      submit.type = "submit";
      submit.textContent = "Send report";
      submit.style.cssText = "border:0;border-radius:6px;padding:10px 14px;background:#e74c3c;color:#fff;font-weight:700;cursor:pointer;";
      const cancel = document.createElement("button");
      cancel.type = "button";
      cancel.textContent = "Cancel";
      cancel.style.cssText = "border:1px solid #424956;border-radius:6px;padding:10px 14px;background:#242a33;color:#eee;cursor:pointer;";
      cancel.addEventListener("click", () => overlay.remove());
      actions.append(submit, cancel);
      form.append(usernameLabel, reasonLabel, detailsLabel, status, actions);
      modal.append(intro, form);
      usernameInput.focus();

      form.addEventListener("submit", async event => {
        event.preventDefault();
        const current = auth.currentUser;
        if (!current) return;
        const enteredUsername = usernameInput.value.trim().replace(/^@+/, "");
        const normalizedUsername = enteredUsername.toLocaleLowerCase();
        const reportDetails = details.value.trim();
        if (!enteredUsername) {
          status.style.color = "#ff8d8d";
          status.textContent = "Enter the username of the player you want to report.";
          return;
        }
        if (reportDetails.length < 10 || reportDetails.length > 1000) {
          status.style.color = "#ff8d8d";
          status.textContent = "Please enter between 10 and 1000 characters.";
          return;
        }
        submit.disabled = true;
        submit.textContent = "Sending…";
        status.style.color = "#a2f56a";
        status.textContent = "Finding player and sending report…";
        let activeRef = null;
        let lockAcquired = false;
        let reportId = null;
        try {
          const usersSnap = await db.ref("users").once("value");
          let target = null;
          usersSnap.forEach(child => {
            const record = child.val() || {};
            const candidate = String(record.username || (record.email ? String(record.email).split("@")[0] : "") || "").trim().replace(/^@+/, "");
            if (candidate && candidate.toLocaleLowerCase() === normalizedUsername) {
              target = { uid: child.key, data: record, username: candidate };
              return true;
            }
            return false;
          });
          if (!target) throw new Error("No player was found with that username. Check the spelling and try again.");
          if (target.uid === current.uid) throw new Error("You cannot report your own account.");

          const reporterSnap = await db.ref("users/" + current.uid).once("value");
          const reporterData = reporterSnap.val() || {};
          const reporterName = displayNameFromUser(reporterData, current.uid) || current.displayName || (current.email || "").split("@")[0] || "Unknown user";
          const targetName = displayNameFromUser(target.data, target.uid);
          const reportRef = db.ref("adminReports").push();
          reportId = reportRef.key;
          activeRef = db.ref("activeReports/" + current.uid);

          const lock = await activeRef.transaction(existingId => {
            if (existingId === null || existingId === undefined) return reportId;
            return;
          });
          if (!lock.committed) throw new Error("You already have an active report. Wait until an admin responds or completes and dismisses it.");
          lockAcquired = true;

          const record = {
            reporterUid: current.uid,
            reporterName,
            targetUid: target.uid,
            targetName,
            targetUsername: target.username,
            reason: reason.value,
            details: reportDetails,
            createdAt: Date.now(),
            status: "open"
          };
          const updates = {};
          updates["adminReports/" + reportId] = record;
          updates["reportInbox/" + current.uid + "/" + reportId] = record;
          await db.ref().update(updates);

          status.textContent = "Report sent successfully to the admin team.";
          status.style.color = "#a2f56a";
          submit.textContent = "Report sent";
          usernameInput.disabled = true;
          reason.disabled = true;
          details.disabled = true;
          submit.disabled = true;
          cancel.textContent = "Close";
          cancel.onclick = () => overlay.remove();
        } catch (err) {
          console.error("Could not submit player report:", err);
          if (lockAcquired && activeRef) {
            try {
              await activeRef.remove();
            } catch (cleanupErr) {
              console.warn("Could not release orphan active-report lock:", cleanupErr);
            }
          }
          status.style.color = "#ff8d8d";
          status.textContent = err && err.message && (err.message.startsWith("No player") || err.message.startsWith("You cannot") || err.message.startsWith("You already have"))
            ? err.message
            : "Couldn't send the report. Publish the updated Firebase rules and try again.";
          submit.disabled = false;
          submit.textContent = "Send report";
        }
      });
    }

    async function openAdminReports() {
      const current = auth.currentUser;
      if (!current || !(await checkIfAdmin(current.uid))) {
        alert("Only admins can view reports.");
        return;
      }
      const { overlay, modal } = makeReportModal("Admin Reports");
      const statusLine = document.createElement("p");
      statusLine.textContent = "Loading reports…";
      statusLine.style.cssText = "color:#aab1bc;font-size:13px;margin:0;";
      modal.appendChild(statusLine);

      const actionButton = (label, background, foreground = "#fff") => {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = label;
        button.style.cssText = "border:0;border-radius:5px;padding:7px 10px;background:" + background + ";color:" + foreground + ";font-weight:700;cursor:pointer;";
        return button;
      };

      async function saveReportChange(report, patch, dismiss = false) {
        const actor = auth.currentUser;
        if (!actor || !(await checkIfAdmin(actor.uid))) throw new Error("Admin access required");
        const updates = {};
        Object.entries(patch).forEach(([key, value]) => {
          updates["adminReports/" + report.id + "/" + key] = value;
        });
        const inboxRef = db.ref("reportInbox/" + report.reporterUid + "/" + report.id);
        const inboxSnap = await inboxRef.once("value");
        if (inboxSnap.exists()) {
          Object.entries(patch).forEach(([key, value]) => {
            updates["reportInbox/" + report.reporterUid + "/" + report.id + "/" + key] = value;
          });
        }
        if (dismiss) {
          const activeRef = db.ref("activeReports/" + report.reporterUid);
          const activeSnap = await activeRef.once("value");
          if (activeSnap.val() === report.id) updates["activeReports/" + report.reporterUid] = null;
        }
        await db.ref().update(updates);
      }

      async function runReportAction(button, report, patch, dismiss = false) {
        button.disabled = true;
        const oldLabel = button.textContent;
        button.textContent = "Saving…";
        try {
          await saveReportChange(report, patch, dismiss);
          overlay.remove();
          await openAdminReports();
        } catch (err) {
          console.error("Could not update report:", err);
          button.disabled = false;
          button.textContent = oldLabel;
          alert("Couldn't update this report. Publish the updated Firebase rules and try again.");
        }
      }

      try {
        const snapshot = await db.ref("adminReports").once("value");
        if (!auth.currentUser || !(await checkIfAdmin(auth.currentUser.uid))) {
          overlay.remove();
          alert("Only admins can view reports.");
          return;
        }
        const reports = [];
        snapshot.forEach(child => {
          const value = child.val();
          if (value && typeof value === "object" && value.status !== "dismissed") reports.push({ id: child.key, ...value });
        });
        reports.sort((a, b) => Number(b.createdAt || 0) - Number(a.createdAt || 0));
        statusLine.remove();
        if (!reports.length) {
          const empty = document.createElement("p");
          empty.textContent = "No active reports. Dismissed reports are hidden from this list.";
          empty.style.cssText = "color:#aab1bc;font-size:13px;margin:0;";
          modal.appendChild(empty);
          return;
        }

        const list = document.createElement("div");
        list.style.cssText = "display:grid;gap:12px;";
        reports.forEach(report => {
          const card = document.createElement("article");
          card.style.cssText = "padding:13px;border:1px solid #303743;background:#0d1015;border-radius:8px;min-width:0;display:grid;gap:9px;";
          const top = document.createElement("div");
          top.style.cssText = "display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap;";
          const heading = document.createElement("div");
          heading.style.cssText = "font-size:14px;font-weight:700;color:#f4f6f8;overflow-wrap:anywhere;";
          heading.textContent = String(report.reason || "Report");
          const badge = document.createElement("span");
          const state = String(report.status || "open");
          const stateLabels = { open: "OPEN", reviewed: "REVIEWED", responded: "RESPONDED", completed: "COMPLETED" };
          const stateColors = { open: "#ffb0a8;background:#3a1c1b;", reviewed: "#aab1bc;background:#252a32;", responded: "#a8d8ff;background:#173149;", completed: "#a2f56a;background:#20321a;" };
          badge.textContent = stateLabels[state] || state.toUpperCase();
          badge.style.cssText = "padding:4px 7px;border-radius:5px;font-size:10px;font-weight:800;letter-spacing:.06em;color:" + (stateColors[state] || stateColors.open);
          top.append(heading, badge);
          const meta = document.createElement("div");
          meta.style.cssText = "font-size:12px;color:#aab1bc;line-height:1.5;overflow-wrap:anywhere;";
          const dateText = Number.isFinite(Number(report.createdAt)) && Number(report.createdAt) > 0 ? new Date(Number(report.createdAt)).toLocaleString() : "Unknown date";
          meta.textContent = "From " + String(report.reporterName || "Unknown user") + " · About " + String(report.targetUsername ? "@" + report.targetUsername : (report.targetName || report.targetAdminName || "Unknown player")) + " · " + dateText;
          const detail = document.createElement("p");
          detail.textContent = String(report.details || "No details provided.");
          detail.style.cssText = "margin:0;color:#e0e4e9;font-size:13px;line-height:1.55;white-space:pre-wrap;overflow-wrap:anywhere;";
          card.append(top, meta, detail);

          if (report.adminResponse) {
            const responseView = document.createElement("p");
            responseView.style.cssText = "margin:0;padding-top:8px;border-top:1px solid #303743;color:#a2f56a;font-size:13px;line-height:1.5;white-space:pre-wrap;overflow-wrap:anywhere;";
            responseView.textContent = "Admin response: " + String(report.adminResponse);
            card.appendChild(responseView);
          }

          const responseLabel = document.createElement("label");
          responseLabel.textContent = report.adminResponse ? "Update response" : "Reply to reporter";
          responseLabel.style.cssText = "display:grid;gap:6px;color:#c4cad3;font-size:12px;";
          const responseInput = document.createElement("textarea");
          responseInput.rows = 3;
          responseInput.maxLength = 1000;
          responseInput.value = String(report.adminResponse || "");
          responseInput.placeholder = "Write a response to the person who submitted this report…";
          responseInput.style.cssText = "width:100%;box-sizing:border-box;resize:vertical;padding:9px 10px;border:1px solid #343b47;border-radius:6px;background:#0b0d11;color:#f1f3f5;font:inherit;line-height:1.45;";
          responseLabel.appendChild(responseInput);
          card.appendChild(responseLabel);

          const actions = document.createElement("div");
          actions.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;align-items:center;";
          const respond = actionButton(report.adminResponse ? "Save response" : "Send response", "#8bd450", "#101010");
          respond.addEventListener("click", async () => {
            const responseText = responseInput.value.trim();
            if (responseText.length < 2 || responseText.length > 1000) {
              alert("Please enter a response between 2 and 1000 characters.");
              return;
            }
            const actor = auth.currentUser;
            if (!actor) return;
            await runReportAction(respond, report, {
              adminResponse: responseText,
              respondedAt: Date.now(),
              respondedBy: actor.uid,
              status: "responded"
            });
          });
          actions.appendChild(respond);

          if (state !== "completed") {
            const complete = actionButton("Mark complete", "#303743", "#f5f6f8");
            complete.addEventListener("click", async () => {
              const actor = auth.currentUser;
              if (!actor) return;
              await runReportAction(complete, report, { status: "completed", completedAt: Date.now(), completedBy: actor.uid });
            });
            actions.appendChild(complete);
          }

          if (state === "responded" || state === "completed") {
            const dismiss = actionButton("Dismiss report", "#242a33", "#e5e9ef");
            dismiss.style.border = "1px solid #424956";
            dismiss.addEventListener("click", async () => {
              const actor = auth.currentUser;
              if (!actor) return;
              if (!confirm("Dismiss this report from the active reports list? The report record will be retained, and the reporter will be allowed to submit another report.")) return;
              await runReportAction(dismiss, report, { status: "dismissed", dismissedAt: Date.now(), dismissedBy: actor.uid }, true);
            });
            actions.appendChild(dismiss);
          }
          card.appendChild(actions);
          list.appendChild(card);
        });
        modal.appendChild(list);
      } catch (err) {
        console.error("Could not load admin reports:", err);
        statusLine.style.color = "#ff8d8d";
        statusLine.textContent = "Couldn't load reports. Check that Firebase rules allow admins to read adminReports.";
      }
    }

    function usernameFromProfileRecord(data, uid) {
      const record = data && typeof data === "object" ? data : {};
      return String(record.username || (record.email ? String(record.email).split("@")[0] : "") || (uid ? String(uid).slice(0, 8) : "user"));
    }

    function styleFriendActionButton(button, kind = "primary") {
      button.type = "button";
      button.className = "profile-save";
      if (kind === "danger") button.style.cssText = "background:#a83232;color:#fff;border:1px solid #d24a4a;";
      else if (kind === "secondary") button.style.cssText = "background:#242a33;color:#eef1f5;border:1px solid #424956;";
      else button.style.cssText = "background:#8bd450;color:#101010;";
      return button;
    }

    async function sendFriendRequest(targetUid) {
      const current = auth.currentUser;
      if (!current || !targetUid || targetUid === current.uid) throw new Error("You cannot add yourself as a friend.");
      const [targetSnap, senderSnap, existingRequestSnap, existingFriendSnap] = await Promise.all([
        db.ref("users/" + targetUid).once("value"),
        db.ref("users/" + current.uid).once("value"),
        db.ref("friendRequests/" + targetUid + "/" + current.uid).once("value"),
        db.ref("friends/" + current.uid + "/" + targetUid).once("value")
      ]);
      if (!targetSnap.exists()) throw new Error("This profile could not be found.");
      if (existingFriendSnap.exists()) throw new Error("You are already friends.");
      if (existingRequestSnap.exists()) throw new Error("You have already sent a friend request.");
      const senderData = senderSnap.val() || {};
      await db.ref("friendRequests/" + targetUid + "/" + current.uid).set({
        fromUid: current.uid,
        fromName: displayNameFromUser(senderData, current.uid),
        fromUsername: usernameFromProfileRecord(senderData, current.uid),
        createdAt: Date.now(),
        status: "pending"
      });
    }

    async function acceptFriendRequest(senderUid, refreshProfileUid, editMode = false) {
      const current = auth.currentUser;
      if (!current || !senderUid || senderUid === current.uid) throw new Error("Invalid friend request.");
      const requestRef = db.ref("friendRequests/" + current.uid + "/" + senderUid);
      const requestSnap = await requestRef.once("value");
      const request = requestSnap.val();
      if (!request || request.status !== "pending") throw new Error("This friend request is no longer pending.");
      const [recipientSnap, senderSnap] = await Promise.all([
        db.ref("users/" + current.uid).once("value"),
        db.ref("users/" + senderUid).once("value")
      ]);
      if (!senderSnap.exists()) throw new Error("This user's account could not be found.");
      const recipientData = recipientSnap.val() || {};
      const senderData = senderSnap.val() || {};
      const timestamp = Date.now();
      const recipientName = displayNameFromUser(recipientData, current.uid);
      const senderName = displayNameFromUser(senderData, senderUid);
      const recipientUsername = usernameFromProfileRecord(recipientData, current.uid);
      const senderUsername = usernameFromProfileRecord(senderData, senderUid);
      const updates = {};
      updates["friends/" + current.uid + "/" + senderUid] = { uid: senderUid, name: senderName, username: senderUsername, since: timestamp };
      updates["friends/" + senderUid + "/" + current.uid] = { uid: current.uid, name: recipientName, username: recipientUsername, since: timestamp };
      await db.ref().update(updates);
      await requestRef.remove();
      if (refreshProfileUid) await openUserProfile(refreshProfileUid, editMode);
    }

    async function declineFriendRequest(senderUid, refreshProfileUid, editMode = false) {
      const current = auth.currentUser;
      if (!current || !senderUid || senderUid === current.uid) return;
      await db.ref("friendRequests/" + current.uid + "/" + senderUid).remove();
      if (refreshProfileUid) await openUserProfile(refreshProfileUid, editMode);
    }

    async function removeFriend(friendUid, refreshProfileUid, editMode = false) {
      const current = auth.currentUser;
      if (!current || !friendUid || friendUid === current.uid) return;
      await Promise.all([
        db.ref("friends/" + current.uid + "/" + friendUid).remove(),
        db.ref("friends/" + friendUid + "/" + current.uid).remove()
      ]);
      if (refreshProfileUid) await openUserProfile(refreshProfileUid, editMode);
    }

    async function appendFriendProfileActions(profileActions, targetUid, targetUsername, profileRequest, requestedEdit) {
      const current = auth.currentUser;
      if (!current || targetUid === current.uid) return;
      const controls = document.createElement("div");
      controls.style.cssText = "display:flex;align-items:center;flex-wrap:wrap;gap:8px;";
      const status = document.createElement("span");
      status.style.cssText = "font-size:12px;color:#aab1bc;";
      status.textContent = "Checking friends…";
      controls.appendChild(status);
      profileActions.appendChild(controls);
      try {
        const currentUid = current.uid;
        const [friendA, friendB, outgoing, incoming] = await Promise.all([
          db.ref("friends/" + currentUid + "/" + targetUid).once("value"),
          db.ref("friends/" + targetUid + "/" + currentUid).once("value"),
          db.ref("friendRequests/" + targetUid + "/" + currentUid).once("value"),
          db.ref("friendRequests/" + currentUid + "/" + targetUid).once("value")
        ]);
        if (profileRequest !== profileRequestCounter || !profilePanel.classList.contains("active")) return;
        controls.replaceChildren();
        status.textContent = "";
        const setStatus = text => { status.textContent = text; if (text && !status.parentNode) controls.appendChild(status); };
        const button = (label, kind, handler) => {
          const el = styleFriendActionButton(document.createElement("button"), kind);
          el.textContent = label;
          el.addEventListener("click", async () => {
            el.disabled = true;
            const oldLabel = el.textContent;
            el.textContent = "Please wait…";
            try {
              await handler();
            } catch (err) {
              console.error("Friend action failed:", err);
              setStatus(err && err.message ? err.message : "That friend action failed. Check your Firebase friend rules.");
              el.disabled = false;
              el.textContent = oldLabel;
            }
          });
          controls.appendChild(el);
          return el;
        };
        if (friendA.exists() || friendB.exists()) {
          button("Friends ✓", "secondary", async () => {} ).disabled = true;
          button("Remove Friend", "danger", () => removeFriend(targetUid, targetUid, false));
        } else if (incoming.exists() && incoming.val() && incoming.val().status === "pending") {
          button("Accept Request", "primary", () => acceptFriendRequest(targetUid, targetUid, false));
          button("Decline", "danger", () => declineFriendRequest(targetUid, targetUid, false));
        } else if (outgoing.exists() && outgoing.val() && outgoing.val().status === "pending") {
          button("Request Sent", "secondary", async () => { throw new Error("Your request is still pending."); }).disabled = true;
          button("Cancel Request", "danger", async () => {
            await db.ref("friendRequests/" + targetUid + "/" + currentUid).remove();
            await openUserProfile(targetUid, false);
          });
        } else {
          button("Add Friend", "primary", async () => {
            await sendFriendRequest(targetUid);
            await openUserProfile(targetUid, false);
          });
        }
        if (status.textContent) controls.appendChild(status);
      } catch (err) {
        console.warn("Could not load friend status:", err);
        controls.replaceChildren();
        const note = document.createElement("span");
        note.style.cssText = "font-size:12px;color:#ff8d8d;";
        note.textContent = "Friend status unavailable. Check Firebase friend rules.";
        controls.appendChild(note);
      }
    }

    async function appendFriendsSections(wrap, profileUid, profileRequest, requestedEdit) {
      const friendsCard = document.createElement("section");
      friendsCard.className = "profile-card profile-friends-card";
      friendsCard.style.cssText = "grid-column:1 / -1;min-width:0;";
      const heading = document.createElement("h3");
      heading.className = "profile-section-title";
      heading.textContent = "Friends";
      const list = document.createElement("div");
      list.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;align-items:flex-start;";
      const loading = document.createElement("p");
      loading.className = "profile-description";
      loading.style.fontSize = "12px";
      loading.textContent = "Loading friends…";
      list.appendChild(loading);
      friendsCard.append(heading, list);
      wrap.appendChild(friendsCard);
      try {
        const snapshot = await db.ref("friends/" + profileUid).once("value");
        if (profileRequest !== profileRequestCounter || !profilePanel.classList.contains("active")) return;
        const friendEntries = [];
        snapshot.forEach(child => {
          const value = child.val();
          if (value && typeof value === "object") friendEntries.push({ uid: child.key, record: value });
        });
        list.replaceChildren();
        if (!friendEntries.length) {
          const empty = document.createElement("p");
          empty.className = "profile-description";
          empty.style.fontSize = "12px";
          empty.textContent = "No friends yet.";
          list.appendChild(empty);
        } else {
          const currentData = await Promise.all(friendEntries.map(async entry => {
            try {
              const userSnap = await db.ref("users/" + entry.uid).once("value");
              return { ...entry, data: userSnap.val() || {} };
            } catch (e) { return { ...entry, data: {} }; }
          }));
          if (profileRequest !== profileRequestCounter || !profilePanel.classList.contains("active")) return;
          currentData.forEach(entry => {
            const name = displayNameFromUser(entry.data, entry.uid) || entry.record.name || "Unknown user";
            const username = usernameFromProfileRecord(entry.data, entry.uid) || entry.record.username || entry.uid.slice(0, 8);
            const friendButton = document.createElement("button");
            friendButton.type = "button";
            friendButton.style.cssText = "padding:8px 11px;border:1px solid #343b47;border-radius:7px;background:#0d1015;color:#e8ebef;font:inherit;font-size:12px;cursor:pointer;max-width:100%;overflow-wrap:anywhere;";
            friendButton.textContent = name + "  ·  @" + username;
            friendButton.classList.add("username-link");
            applyUsernameColor(friendButton, entry.uid, entry.data);
            friendButton.title = "View " + name + "'s profile";
            friendButton.addEventListener("mouseenter", () => { friendButton.style.borderColor = "#8bd450"; });
            friendButton.addEventListener("mouseleave", () => { friendButton.style.borderColor = "#343b47"; });
            friendButton.addEventListener("click", () => openUserProfile(entry.uid));
            list.appendChild(friendButton);
          });
        }
      } catch (err) {
        console.warn("Could not load profile friends:", err);
        list.replaceChildren();
        const error = document.createElement("p");
        error.className = "profile-description";
        error.style.cssText = "font-size:12px;color:#ff8d8d;";
        error.textContent = "Couldn't load this friends list. Check your Firebase friend rules.";
        list.appendChild(error);
      }

      if (profileUid !== auth.currentUser?.uid) return;
      const requestCard = document.createElement("section");
      requestCard.className = "profile-card profile-friend-requests-card";
      requestCard.style.cssText = "grid-column:1 / -1;min-width:0;";
      const requestHeading = document.createElement("h3");
      requestHeading.className = "profile-section-title";
      requestHeading.textContent = "Friend Requests";
      const requestList = document.createElement("div");
      requestList.style.cssText = "display:grid;gap:10px;";
      const requestLoading = document.createElement("p");
      requestLoading.className = "profile-description";
      requestLoading.style.fontSize = "12px";
      requestLoading.textContent = "Loading requests…";
      requestList.appendChild(requestLoading);
      requestCard.append(requestHeading, requestList);
      wrap.appendChild(requestCard);
      try {
        const requestSnap = await db.ref("friendRequests/" + profileUid).once("value");
        if (profileRequest !== profileRequestCounter || !profilePanel.classList.contains("active")) return;
        const requests = [];
        requestSnap.forEach(child => {
          const request = child.val();
          if (request && request.status === "pending") requests.push({ uid: child.key, request });
        });
        requestList.replaceChildren();
        if (!requests.length) {
          const empty = document.createElement("p");
          empty.className = "profile-description";
          empty.style.fontSize = "12px";
          empty.textContent = "No pending friend requests.";
          requestList.appendChild(empty);
        } else {
          const requestRecords = await Promise.all(requests.map(async item => {
            try {
              const userSnap = await db.ref("users/" + item.uid).once("value");
              return { ...item, data: userSnap.val() || {} };
            } catch (e) { return { ...item, data: {} }; }
          }));
          if (profileRequest !== profileRequestCounter || !profilePanel.classList.contains("active")) return;
          requestRecords.forEach(item => {
            const row = document.createElement("div");
            row.style.cssText = "display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;padding:10px;border:1px solid #303743;border-radius:7px;background:#0d1015;";
            const profileButton = document.createElement("button");
            profileButton.type = "button";
            profileButton.style.cssText = "border:0;background:transparent;padding:0;color:#eef1f5;font:inherit;cursor:pointer;text-align:left;overflow-wrap:anywhere;";
            profileButton.textContent = displayNameFromUser(item.data, item.uid) + "  ·  @" + usernameFromProfileRecord(item.data, item.uid);
            profileButton.classList.add("username-link");
            applyUsernameColor(profileButton, item.uid, item.data);
            profileButton.addEventListener("click", () => openUserProfile(item.uid));
            const actions = document.createElement("div");
            actions.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;";
            const accept = styleFriendActionButton(document.createElement("button"), "primary");
            accept.textContent = "Accept";
            const decline = styleFriendActionButton(document.createElement("button"), "danger");
            decline.textContent = "Decline";
            accept.addEventListener("click", async () => {
              accept.disabled = decline.disabled = true;
              accept.textContent = "Accepting…";
              try { await acceptFriendRequest(item.uid, profileUid, requestedEdit); }
              catch (err) { console.error("Could not accept friend request:", err); accept.disabled = decline.disabled = false; accept.textContent = "Accept"; alert(err.message || "Couldn't accept the friend request. Check Firebase friend rules."); }
            });
            decline.addEventListener("click", async () => {
              accept.disabled = decline.disabled = true;
              decline.textContent = "Declining…";
              try { await declineFriendRequest(item.uid, profileUid, requestedEdit); }
              catch (err) { console.error("Could not decline friend request:", err); accept.disabled = decline.disabled = false; decline.textContent = "Decline"; alert(err.message || "Couldn't decline the friend request. Check Firebase friend rules."); }
            });
            actions.append(accept, decline);
            row.append(profileButton, actions);
            requestList.appendChild(row);
          });
        }
      } catch (err) {
        console.warn("Could not load friend requests:", err);
        requestList.replaceChildren();
        const error = document.createElement("p");
        error.className = "profile-description";
        error.style.cssText = "font-size:12px;color:#ff8d8d;";
        error.textContent = "Couldn't load requests. Check your Firebase friend rules.";
        requestList.appendChild(error);
      }
    }

    async function countUserMessages(uid) {
      try {
        const snapshots = await Promise.all(PUBLIC_CHANNELS.map(channel => db.ref("messages/" + channel).once("value")));
        let total = 0;
        snapshots.forEach(snapshot => snapshot.forEach(child => {
          const message = child.val();
          if (message && message.uid === uid) total += 1;
        }));
        return total;
      } catch (err) {
        console.warn("Could not count profile messages:", err);
        return "—";
      }
    }

    function makeProfileStat(label, value, accent = false) {
      const card = document.createElement("div");
      card.className = "profile-stat";
      const heading = document.createElement("div");
      heading.className = "profile-stat-label";
      heading.textContent = label;
      const number = document.createElement("div");
      number.className = "profile-stat-value" + (accent ? " accent" : "");
      number.textContent = String(value);
      card.append(heading, number);
      return card;
    }

    async function openUserProfile(uid, editMode = false) {
      if (!uid || !auth.currentUser) return;
      const profileRequest = ++profileRequestCounter;
      const isOwn = uid === auth.currentUser.uid;
      if (editMode && !isOwn) editMode = false;
      const requestedEdit = isOwn && editMode;

      messagesDiv.classList.add("hidden");
      messageForm.classList.add("hidden");
      moderationPanel.classList.remove("active");
      profilePanel.classList.add("active");
      profilePanel.classList.toggle("editing", requestedEdit);
      profilePanel.dataset.profileUid = uid;
      profilePanel.dataset.editing = requestedEdit ? "true" : "false";
      syncMessageComposerState();
      profilePanel.replaceChildren();
      document.getElementById("current-channel").textContent = "Profile";
      document.querySelectorAll(".channel").forEach(el => {
        el.classList.toggle("active", requestedEdit && el.dataset.channel === "profile");
      });

      const wrap = document.createElement("div");
      wrap.className = "profile-wrap";
      const back = document.createElement("button");
      back.type = "button";
      back.className = "profile-back";
      back.textContent = "← Back to chat";
      back.addEventListener("click", restorePreviousView);
      wrap.appendChild(back);
      const loadingCard = document.createElement("div");
      loadingCard.className = "profile-card";
      const loading = document.createElement("p");
      loading.className = "profile-description";
      loading.textContent = "Loading profile…";
      loadingCard.appendChild(loading);
      wrap.appendChild(loadingCard);
      profilePanel.appendChild(wrap);

      let data = {};
      try {
        const snap = await db.ref("users/" + uid).once("value");
        data = snap.val() || {};
      } catch (err) {
        console.error("Could not load profile", err);
        loading.textContent = "Couldn't load this profile. Check your Firebase Realtime Database read permissions.";
        return;
      }

      if (profileRequest !== profileRequestCounter || !profilePanel.classList.contains("active")) return;
      const displayName = displayNameFromUser(data, uid);
      const username = data.username || (uid === auth.currentUser.uid ? (auth.currentUser.email || "").split("@")[0] : uid.slice(0, 8));
      const descriptionText = (data.profile && typeof data.profile.description === "string" && data.profile.description.trim()) || "This user hasn't added a description yet.";
      const [adminFlag, modFlag, juniorFlag, messageCount, levelRecord] = await Promise.all([
        readRoleFlag("admins/" + uid),
        readRoleFlag("moderators/" + uid),
        readRoleFlag("userBadges/" + uid + "/Junior Moderator"),
        countUserMessages(uid),
        db.ref("levels/" + uid).once("value").then(snapshot => snapshot.val() || {}).catch(() => ({}))
      ]);
      const perksFlag = adminFlag === true;
      adminRoleCache[uid] = perksFlag;
      if (profileRequest !== profileRequestCounter || !profilePanel.classList.contains("active")) return;
      const roleLabel = adminFlag === true ? "ADMIN" : (juniorFlag === true ? "JUNIOR MODERATOR" : (modFlag === true ? "MODERATOR" : "MEMBER"));
      const availableProfileBadges = await getUserBadges(uid, adminFlag === true, modFlag === true);
      const hasOGBadge = availableProfileBadges.includes("OG");
      if (profileRequest !== profileRequestCounter || !profilePanel.classList.contains("active")) return;
      let featuredBadgeName = availableProfileBadges.includes(String(data.profileBadgeSymbol || "")) ? String(data.profileBadgeSymbol) : "";

      wrap.replaceChildren(back);
      const hero = document.createElement("section");
      hero.className = "profile-hero";
      const banner = document.createElement("div");
      banner.className = "profile-banner";
      banner.setAttribute("aria-hidden", "true");
      const savedBannerColor = (data.bannerColor && /^#[0-9a-fA-F]{6}$/.test(data.bannerColor)) ? data.bannerColor : "#4c5fc0";
      banner.style.backgroundColor = savedBannerColor;
      banner.classList.toggle("chirp-rainbow-banner", perksFlag === true && data.bannerRainbow === true);
      const savedUsernameColor = (data.usernameColor && /^#[0-9a-fA-F]{6}$/.test(data.usernameColor)) ? data.usernameColor : "#eeeeee";
      const avatar = document.createElement("div");
      avatar.className = "profile-avatar";
      avatar.dataset.editable = isOwn ? "true" : "false";
      avatar.style.position = "relative";
      avatar.style.overflow = "hidden";
      renderProfileAvatarContent(avatar, displayName, featuredBadgeName);
      let currentProfileDisplayName = displayName;
      let openSymbolPicker = null;
      if (isOwn) {
        avatar.setAttribute("role", "button");
        avatar.setAttribute("tabindex", "0");
        avatar.setAttribute("aria-haspopup", "dialog");
        avatar.setAttribute("title", "Click to choose a badge symbol for your profile");
        avatar.style.cursor = "pointer";
        avatar.style.pointerEvents = "auto";
        avatar.style.transition = "transform .12s ease,border-color .12s ease";
        openSymbolPicker = () => openProfileBadgePicker(uid, avatar, currentProfileDisplayName, featuredBadgeName, chosen => {
          featuredBadgeName = chosen || "";
          data.profileBadgeSymbol = featuredBadgeName || null;
          if (usersCache[uid]) {
            if (featuredBadgeName) usersCache[uid].profileBadgeSymbol = featuredBadgeName;
            else delete usersCache[uid].profileBadgeSymbol;
          }
          renderProfileAvatarContent(avatar, currentProfileDisplayName, featuredBadgeName);
          avatar.title = featuredBadgeName ? "Featured badge symbol: " + ((BADGES[featuredBadgeName] || DEFAULT_BADGES[featuredBadgeName] || {}).label || featuredBadgeName) : "Click to choose a badge symbol for your profile";
          avatar.style.cursor = "pointer";
          avatar.setAttribute("aria-haspopup", "dialog");
        });
        avatar.addEventListener("click", event => {
          event.preventDefault();
          event.stopPropagation();
          if (openSymbolPicker) openSymbolPicker();
        });
        avatar.addEventListener("keydown", event => {
          if (event.key === "Enter" || event.key === " ") { event.preventDefault(); openSymbolPicker(); }
        });
        avatar.addEventListener("mouseenter", () => { avatar.style.transform = "scale(1.035)"; avatar.style.borderColor = "#8bd450"; });
        avatar.addEventListener("mouseleave", () => { avatar.style.transform = "scale(1)"; avatar.style.borderColor = "#343c48"; });
      } else {
        avatar.setAttribute("role", "img");
      }
      const identity = document.createElement("div");
      identity.className = "profile-identity";
      const titleRow = document.createElement("div");
      titleRow.className = "profile-title-row";
      const title = document.createElement("h2");
      title.className = "profile-title" + (juniorFlag === true && adminFlag !== true ? " junior-moderator" : "");
      title.textContent = displayName;
      if (!(juniorFlag === true && adminFlag !== true)) title.style.color = savedUsernameColor;
      applyUsernameColor(title, uid, data);
      titleRow.appendChild(title);
      const handle = document.createElement("div");
      handle.className = "profile-handle" + (juniorFlag === true && adminFlag !== true ? " junior-moderator" : "");
      handle.textContent = "@" + username;
      if (!(juniorFlag === true && adminFlag !== true)) handle.style.color = savedUsernameColor;
      applyUsernameColor(handle, uid, data);

      const pills = document.createElement("div");
      pills.className = "profile-pills";
      const rolePill = document.createElement("span");
      rolePill.className = "profile-pill";
      rolePill.textContent = roleLabel;
      const statusPill = document.createElement("span");
      statusPill.className = "profile-pill " + (data.online ? "online" : "offline");
      statusPill.textContent = data.online ? "● ONLINE" : "○ OFFLINE";
      pills.append(rolePill, statusPill);
      const badgeArea = document.createElement("div");
      badgeArea.className = "profile-badges";
      await appendBadges(badgeArea, uid, adminFlag === true, modFlag === true);
      if (profileRequest !== profileRequestCounter || !profilePanel.classList.contains("active")) return;
      identity.append(titleRow, handle, badgeArea, pills);
      hero.append(banner, avatar, identity);
      wrap.appendChild(hero);

      const stats = document.createElement("div");
      stats.className = "profile-stats-grid";
      const profileLevelInfo = getLevelInfo(levelRecord.xp || 0);
      stats.append(
        makeProfileStat("MESSAGES SENT", messageCount, true),
        makeProfileStat("LEVEL", profileLevelInfo.level, true),
        makeProfileStat("TOTAL XP", profileLevelInfo.totalXp.toLocaleString(), true),
        makeProfileStat("BADGES", badgeArea.querySelectorAll(".badge-icon").length),
        makeProfileStat("ACCOUNT ROLE", roleLabel)
      );
      if (thanksgivingEventEnabled || christmasEventEnabled) {
        stats.appendChild(makeProfileStat("TOKENS", formatThanksgivingTokens(data.tokens || 0), true));
      }
      wrap.appendChild(stats);

      const levelProgressCard = document.createElement("section");
      levelProgressCard.className = "profile-card";
      levelProgressCard.style.cssText = "grid-column:1 / -1;padding:14px 16px;";
      const levelProgressHeader = document.createElement("div");
      levelProgressHeader.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:9px;";
      const levelProgressTitle = document.createElement("span");
      levelProgressTitle.textContent = "Progress to Level " + (profileLevelInfo.level + 1);
      levelProgressTitle.style.cssText = "color:#eef1f5;font-size:13px;font-weight:650;";
      const levelProgressValue = document.createElement("span");
      levelProgressValue.textContent = profileLevelInfo.currentXp.toLocaleString() + " / " + profileLevelInfo.neededXp.toLocaleString() + " XP";
      levelProgressValue.style.cssText = "color:#aab5c3;font-size:12px;font-variant-numeric:tabular-nums;white-space:nowrap;";
      levelProgressHeader.append(levelProgressTitle, levelProgressValue);
      const levelProgressTrack = document.createElement("div");
      levelProgressTrack.setAttribute("role", "progressbar");
      levelProgressTrack.setAttribute("aria-label", "Progress to next level");
      levelProgressTrack.setAttribute("aria-valuemin", "0");
      levelProgressTrack.setAttribute("aria-valuemax", String(profileLevelInfo.neededXp));
      levelProgressTrack.setAttribute("aria-valuenow", String(profileLevelInfo.currentXp));
      levelProgressTrack.style.cssText = "width:100%;height:9px;border-radius:999px;overflow:hidden;background:#252d38;";
      const levelProgressFill = document.createElement("div");
      levelProgressFill.style.cssText = "height:100%;width:" + profileLevelInfo.progress + "%;border-radius:999px;background:#5687e8;transition:width .25s ease;";
      levelProgressTrack.appendChild(levelProgressFill);
      levelProgressCard.append(levelProgressHeader, levelProgressTrack);
      wrap.appendChild(levelProgressCard);

      const profileActions = document.createElement("div");
      profileActions.style.cssText = "display:flex;align-items:center;flex-wrap:wrap;gap:8px;grid-column:1 / -1;";
      if (thanksgivingEventEnabled && isOwn) {
        const claimButton = document.createElement("button");
        claimButton.type = "button";
        claimButton.className = "profile-save";
        const lastClaim = Number(data.thanksgivingLastClaim || 0);
        const claimRemaining = lastClaim ? THANKSGIVING_DAILY_COOLDOWN - (Date.now() - lastClaim) : 0;
        const nextReward = getThanksgivingDailyReward(data.tokens || 0);
        claimButton.disabled = claimRemaining > 0;
        claimButton.textContent = claimRemaining > 0 ? "Daily reward claimed" : "Claim daily tokens (+" + formatThanksgivingTokens(nextReward) + ")";
        claimButton.title = claimRemaining > 0 ? "Available again in " + formatThanksgivingWait(claimRemaining) : "Claim your daily reward. The 24-hour cooldown starts when you claim.";
        claimButton.addEventListener("click", () => claimThanksgivingDailyTokens(uid, claimButton));
        profileActions.appendChild(claimButton);
        if (claimRemaining > 0) {
          const claimNote = document.createElement("span");
          claimNote.style.cssText = "color:#aeb5c0;font-size:12px;";
          claimNote.textContent = "Next claim in " + formatThanksgivingWait(claimRemaining) + " · next reward " + formatThanksgivingTokens(getThanksgivingDailyReward(data.tokens || 0)) + " tokens";
          profileActions.appendChild(claimNote);
        }
      }
      if (christmasEventEnabled && isOwn) {
        const christmasClaimButton = document.createElement("button");
        christmasClaimButton.type = "button";
        christmasClaimButton.className = "profile-save";
        const christmasLastClaim = Number(data.christmasLastClaim || 0);
        const christmasClaimRemaining = christmasLastClaim ? CHRISTMAS_DAILY_COOLDOWN - (Date.now() - christmasLastClaim) : 0;
        const christmasNextReward = getChristmasDailyReward(data.tokens || 0);
        christmasClaimButton.disabled = christmasClaimRemaining > 0;
        christmasClaimButton.textContent = christmasClaimRemaining > 0 ? "Christmas daily claimed" : "Claim Christmas tokens (+" + formatChristmasTokens(christmasNextReward) + ")";
        christmasClaimButton.title = christmasClaimRemaining > 0 ? "Available again in " + formatChristmasWait(christmasClaimRemaining) : "Claim your Christmas daily reward. The 24-hour cooldown starts when you claim.";
        christmasClaimButton.addEventListener("click", () => claimChristmasDailyTokens(uid, christmasClaimButton));
        profileActions.appendChild(christmasClaimButton);
        if (christmasClaimRemaining > 0) {
          const christmasClaimNote = document.createElement("span");
          christmasClaimNote.style.cssText = "color:#aeb5c0;font-size:12px;";
          christmasClaimNote.textContent = "Christmas claim in " + formatChristmasWait(christmasClaimRemaining) + " · next reward " + formatChristmasTokens(getChristmasDailyReward(data.tokens || 0)) + " tokens";
          profileActions.appendChild(christmasClaimNote);
        }
      }
      if ((thanksgivingEventEnabled || christmasEventEnabled) && currentUserIsAdmin) {
        const addTokensButton = document.createElement("button");
        addTokensButton.type = "button";
        addTokensButton.className = "profile-save";
        addTokensButton.textContent = "Add tokens";
        addTokensButton.addEventListener("click", () => adjustThanksgivingTokens(uid, 1));
        const takeTokensButton = document.createElement("button");
        takeTokensButton.type = "button";
        takeTokensButton.className = "profile-save";
        takeTokensButton.textContent = "Take tokens";
        takeTokensButton.style.cssText = "background:#943d35;color:#fff;";
        takeTokensButton.addEventListener("click", () => adjustThanksgivingTokens(uid, -1));
        profileActions.append(addTokensButton, takeTokensButton);
      }
      if (isOwn && typeof openSymbolPicker === "function") {
        const changeSymbolBtn = document.createElement("button");
        changeSymbolBtn.type = "button";
        changeSymbolBtn.className = "profile-save";
        changeSymbolBtn.textContent = "Change profile symbol";
        changeSymbolBtn.title = "Choose a badge symbol to display inside your profile circle";
        changeSymbolBtn.addEventListener("click", () => openSymbolPicker && openSymbolPicker());
        profileActions.appendChild(changeSymbolBtn);
      }

      if (!isOwn) {
        const reportBtn = document.createElement("button");
        reportBtn.type = "button";
        reportBtn.className = "profile-save";
        reportBtn.style.cssText = "background:#e74c3c;color:#fff;";
        reportBtn.textContent = "Report Player";
        reportBtn.addEventListener("click", () => openAdminReportForm());
        profileActions.appendChild(reportBtn);
        if (currentUserIsJuniorModerator && !currentUserIsAdmin && adminFlag !== true && juniorFlag !== true && data.banned !== true) {
          const currentlyMuted = Number(data.mutedUntil || 0) > Date.now();
          const juniorMuteBtn = document.createElement("button");
          juniorMuteBtn.type = "button";
          juniorMuteBtn.className = "profile-save";
          juniorMuteBtn.style.cssText = "background:#b9782d;color:#fff;";
          juniorMuteBtn.textContent = currentlyMuted ? "Already muted" : "Mute 5 min";
          juniorMuteBtn.title = currentlyMuted ? "This user is already muted. Junior Moderators cannot remove mutes." : "Apply a fixed 5-minute mute";
          juniorMuteBtn.disabled = currentlyMuted;
          juniorMuteBtn.addEventListener("click", async () => {
            juniorMuteBtn.disabled = true;
            juniorMuteBtn.textContent = "Muting…";
            const muted = await muteUser(uid, 5);
            if (muted) {
              await openUserProfile(uid);
            } else {
              juniorMuteBtn.disabled = false;
              juniorMuteBtn.textContent = "Mute 5 min";
            }
          });
          profileActions.appendChild(juniorMuteBtn);
        }
        await appendFriendProfileActions(profileActions, uid, username, profileRequest, requestedEdit);
        if (profileRequest !== profileRequestCounter || !profilePanel.classList.contains("active")) return;
      }

      if (adminFlag === true && currentUserIsAdmin) {
        const viewReportsBtn = document.createElement("button");
        viewReportsBtn.type = "button";
        viewReportsBtn.className = "profile-save";
        viewReportsBtn.style.cssText = "background:#303743;color:#f5f6f8;border:1px solid #48515f;";
        viewReportsBtn.textContent = "View Reports";
        viewReportsBtn.addEventListener("click", openAdminReports);
        profileActions.appendChild(viewReportsBtn);
      }
      wrap.appendChild(profileActions);

      const aboutCard = document.createElement("section");
      aboutCard.className = "profile-card profile-about-card";
      const aboutTitle = document.createElement("h3");
      aboutTitle.className = "profile-section-title";
      aboutTitle.textContent = "About";
      const description = document.createElement("p");
      description.className = "profile-description";
      description.textContent = descriptionText;
      aboutCard.append(aboutTitle, description);
      wrap.appendChild(aboutCard);

      await appendFriendsSections(wrap, uid, profileRequest, requestedEdit);
      if (profileRequest !== profileRequestCounter || !profilePanel.classList.contains("active")) return;

      if (requestedEdit) {
        const editCard = document.createElement("section");
        editCard.className = "profile-card profile-edit-card";
        const form = document.createElement("form");
        form.className = "profile-form";
        const nameLabel = document.createElement("label");
        nameLabel.textContent = "Display name";
        const nameInput = document.createElement("input");
        nameInput.name = "displayName";
        nameInput.maxLength = 32;
        nameInput.required = true;
        nameInput.value = auth.currentUser.displayName || data.name || "";
        nameLabel.appendChild(nameInput);
        const descLabel = document.createElement("label");
        descLabel.textContent = "Description";
        const descInput = document.createElement("textarea");
        descInput.name = "description";
        descInput.maxLength = 180;
        descInput.placeholder = "A little about you…";
        descInput.value = (data.profile && typeof data.profile.description === "string") ? data.profile.description : "";
        descLabel.appendChild(descInput);

        const colorLabel = document.createElement("label");
        colorLabel.textContent = "Username color (chat and profile)";
        const colorInput = document.createElement("input");
        colorInput.type = "color";
        colorInput.name = "usernameColor";
        colorInput.value = (data.usernameColor && /^#[0-9a-fA-F]{6}$/.test(data.usernameColor)) ? data.usernameColor : "#eeeeee";
        colorLabel.appendChild(colorInput);

        let usernameGradientInput = null;
        let usernameGradientColorInputs = [];
        let usernameGradientSettings = null;
        if (hasOGBadge) {
          const savedGradientColors = ["#ff5b75", "#a855f7", "#38bdf8"].map((fallback, index) => {
            const existing = Array.isArray(data.usernameGradientColors) ? data.usernameGradientColors[index] : (data.usernameGradientColors && data.usernameGradientColors[index]);
            return typeof existing === "string" && /^#[0-9a-fA-F]{6}$/.test(existing) ? existing : fallback;
          });
          usernameGradientSettings = document.createElement("div");
          usernameGradientSettings.style.cssText = "display:flex;align-items:center;gap:9px;flex-wrap:wrap;padding:0;margin:0;border:0;background:transparent;";
          const gradientToggleLabel = document.createElement("label");
          gradientToggleLabel.style.cssText = "display:inline-flex;align-items:center;gap:6px;color:#aeb8c7;font-size:12px;cursor:pointer;white-space:nowrap;";
          usernameGradientInput = document.createElement("input");
          usernameGradientInput.type = "checkbox";
          usernameGradientInput.name = "usernameGradientEnabled";
          usernameGradientInput.checked = data.usernameGradientEnabled === true;
          usernameGradientInput.setAttribute("aria-label", "Enable OG username gradient");
          gradientToggleLabel.append(usernameGradientInput, document.createTextNode("OG gradient"));
          usernameGradientSettings.appendChild(gradientToggleLabel);
          ["First color", "Middle color", "Last color"].forEach((labelText, index) => {
            const input = document.createElement("input");
            input.type = "color";
            input.name = "usernameGradientColor" + (index + 1);
            input.value = savedGradientColors[index];
            input.setAttribute("aria-label", labelText + " for OG username gradient");
            input.title = labelText;
            input.style.cssText = "width:36px;height:28px;padding:2px;border:1px solid #3a4657;border-radius:5px;background:#0c0e12;cursor:pointer;";
            usernameGradientColorInputs.push(input);
            usernameGradientSettings.appendChild(input);
          });
        }

        const bannerLabel = document.createElement("label");
        bannerLabel.textContent = "Profile banner color";
        const bannerColorInput = document.createElement("input");
        bannerColorInput.type = "color";
        bannerColorInput.name = "bannerColor";
        bannerColorInput.value = savedBannerColor;
        bannerColorInput.setAttribute("aria-label", "Profile banner color");
        bannerLabel.appendChild(bannerColorInput);
        bannerColorInput.addEventListener("input", () => {
          banner.style.backgroundColor = bannerColorInput.value;
        });
        let usernameRainbowInput = null;
        let bannerRainbowInput = null;
        let usernameGlowInput = null;
        let messageColorInput = null;
        if (perksFlag === true) {
          const usernameRainbowLabel = document.createElement("label");
          usernameRainbowLabel.className = "profile-rainbow-option";
          usernameRainbowInput = document.createElement("input");
          usernameRainbowInput.type = "checkbox";
          usernameRainbowInput.name = "usernameRainbow";
          usernameRainbowInput.checked = data.usernameRainbow === true;
          usernameRainbowLabel.append(usernameRainbowInput, document.createTextNode("Rainbow username (admins only)"));
          usernameRainbowInput.addEventListener("change", () => {
            if (usernameRainbowInput.checked && usernameGradientInput) usernameGradientInput.checked = false;
            updateUsernamePreview();
          });
          const bannerRainbowLabel = document.createElement("label");
          bannerRainbowLabel.className = "profile-rainbow-option";
          bannerRainbowInput = document.createElement("input");
          bannerRainbowInput.type = "checkbox";
          bannerRainbowInput.name = "bannerRainbow";
          bannerRainbowInput.checked = data.bannerRainbow === true;
          bannerRainbowLabel.append(bannerRainbowInput, document.createTextNode("Rainbow banner (admins only)"));
          bannerRainbowInput.addEventListener("change", () => {
            banner.classList.toggle("chirp-rainbow-banner", bannerRainbowInput.checked);
            if (!bannerRainbowInput.checked) banner.style.backgroundColor = bannerColorInput.value;
          });
          const glowLabel = document.createElement("label");
          glowLabel.className = "profile-rainbow-option";
          usernameGlowInput = document.createElement("input");
          usernameGlowInput.type = "checkbox";
          usernameGlowInput.name = "usernameGlow";
          usernameGlowInput.checked = data.usernameGlow === true;
          glowLabel.append(usernameGlowInput, document.createTextNode("Soft animated username glow (admins only)"));
          usernameGlowInput.addEventListener("change", () => {
            title.classList.toggle("chirp-elite-glow", usernameGlowInput.checked);
            handle.classList.toggle("chirp-elite-glow", usernameGlowInput.checked);
          });

          const messageColorLabel = document.createElement("label");
          messageColorLabel.textContent = "Chat message color (admins only)";
          messageColorInput = document.createElement("input");
          messageColorInput.type = "color";
          messageColorInput.name = "messageColor";
          const existingMessageColor = data.profile && /^#[0-9a-fA-F]{6}$/.test(data.profile.messageColor || "")
            ? data.profile.messageColor : "#eeeeee";
          messageColorInput.value = existingMessageColor;
          messageColorInput.setAttribute("aria-label", "Chat message color for administrators");
          messageColorLabel.appendChild(messageColorInput);
          const messageColorHint = document.createElement("small");
          messageColorHint.textContent = "Changes the color of your message text for everyone in chat.";
          messageColorHint.style.cssText = "display:block;color:#9aa4b2;margin-top:4px;";
          messageColorLabel.appendChild(messageColorHint);

          form.append(usernameRainbowLabel, bannerRainbowLabel, glowLabel, messageColorLabel);
        }
        const updateUsernamePreview = () => {
          const gradientEnabled = hasOGBadge && usernameGradientInput && usernameGradientInput.checked;
          if (gradientEnabled && usernameRainbowInput) usernameRainbowInput.checked = false;
          const previewData = Object.assign({}, data, {
            usernameColor: colorInput.value,
            usernameRainbow: perksFlag === true && usernameRainbowInput ? usernameRainbowInput.checked : data.usernameRainbow === true,
            usernameGradientEnabled: !!gradientEnabled,
            usernameGradientColors: usernameGradientColorInputs.length ? usernameGradientColorInputs.map(input => input.value) : data.usernameGradientColors
          });
          applyUsernameColor(title, uid, previewData);
          applyUsernameColor(handle, uid, previewData);
        };
        colorInput.addEventListener("input", updateUsernamePreview);
        if (usernameGradientInput) {
          usernameGradientInput.addEventListener("change", () => {
            if (usernameGradientInput.checked && usernameRainbowInput) usernameRainbowInput.checked = false;
            updateUsernamePreview();
          });
          usernameGradientColorInputs.forEach(input => input.addEventListener("input", updateUsernamePreview));
        }

        const save = document.createElement("button");
        save.type = "submit";
        save.className = "profile-save";
        save.textContent = "Save profile";
        const status = document.createElement("div");
        status.className = "profile-status";
        status.setAttribute("aria-live", "polite");
        form.append(nameLabel, descLabel, colorLabel);
        if (usernameGradientSettings) form.appendChild(usernameGradientSettings);
        form.append(bannerLabel, save, status);
        form.addEventListener("submit", async event => {
          event.preventDefault();
          if (!auth.currentUser || auth.currentUser.uid !== uid) return;
          const newName = nameInput.value.trim();
          const newDescription = descInput.value.trim().slice(0, 180);
          const newColor = colorInput.value;
          const newBannerColor = bannerColorInput.value;
          const wantsUsernameGradient = hasOGBadge && usernameGradientInput && usernameGradientInput.checked;
          const newUsernameGradientColors = usernameGradientColorInputs.length ? usernameGradientColorInputs.map(input => input.value) : (data.usernameGradientColors || ["#ff5b75", "#a855f7", "#38bdf8"]);
          const updatedProfile = Object.assign({}, data.profile && typeof data.profile === "object" ? data.profile : {}, {
            description: newDescription
          });
          if (perksFlag === true && messageColorInput) updatedProfile.messageColor = messageColorInput.value;
          if (newName.length < 2) {
            status.className = "profile-status error";
            status.textContent = "Display name must be at least 2 characters.";
            return;
          }
          const restricted = ["#ffcc33", "#55b9ef", "#55e878", "#ffd700", "#67d7a4"];
          function colorDistance(c1, c2) {
            const r1 = parseInt(c1.slice(1,3),16), g1 = parseInt(c1.slice(3,5),16), b1 = parseInt(c1.slice(5,7),16);
            const r2 = parseInt(c2.slice(1,3),16), g2 = parseInt(c2.slice(3,5),16), b2 = parseInt(c2.slice(5,7),16);
            return Math.sqrt((r1-r2)**2 + (g1-g2)**2 + (b1-b2)**2);
          }
          const tooClose = restricted.some(rc => colorDistance(newColor, rc) < 60);
          if (tooClose) {
            status.className = "profile-status error";
            status.textContent = "That color is too close to a role or badge color. Please pick a different one.";
            return;
          }
          save.disabled = true;
          status.className = "profile-status";
          status.textContent = "Saving…";
          try {
            const stillOwnsOGBadge = hasOGBadge && (await getUserBadges(uid, adminFlag === true, modFlag === true)).includes("OG");
            if (wantsUsernameGradient && !stillOwnsOGBadge) {
              status.className = "profile-status error";
              status.textContent = "The OG badge is required to use a username gradient.";
              return;
            }
            const savedUsernameGradientEnabled = !!(wantsUsernameGradient && stillOwnsOGBadge);
            const savedUsernameRainbow = perksFlag === true && usernameRainbowInput ? usernameRainbowInput.checked : false;
            await auth.currentUser.updateProfile({ displayName: newName });
            const userUpdate = {
              name: newName,
              username: (auth.currentUser.email || "").split("@")[0],
              usernameColor: newColor,
              bannerColor: newBannerColor,
              usernameGradientEnabled: savedUsernameGradientEnabled,
              usernameGradientColors: newUsernameGradientColors
            };
            if (perksFlag === true) {
              userUpdate.usernameRainbow = savedUsernameRainbow;
              userUpdate.bannerRainbow = bannerRainbowInput ? bannerRainbowInput.checked : false;
              userUpdate.usernameGlow = usernameGlowInput ? usernameGlowInput.checked : false;
            }
            await db.ref("users/" + uid).update(userUpdate);
            await db.ref("users/" + uid + "/profile/description").set(newDescription);
            if (perksFlag === true && messageColorInput) {
              await db.ref("users/" + uid + "/profile/messageColor").set(messageColorInput.value);
            }
            if (!usersCache[uid]) usersCache[uid] = Object.assign({}, data);
            if (usersCache[uid]) {
              usersCache[uid].name = newName;
              usersCache[uid].usernameColor = newColor;
              usersCache[uid].bannerColor = newBannerColor;
              usersCache[uid].usernameRainbow = savedUsernameRainbow;
              usersCache[uid].usernameGradientEnabled = savedUsernameGradientEnabled;
              usersCache[uid].usernameGradientColors = newUsernameGradientColors;
              usersCache[uid].bannerRainbow = perksFlag === true && bannerRainbowInput ? bannerRainbowInput.checked : false;
              usersCache[uid].usernameGlow = perksFlag === true && usernameGlowInput ? usernameGlowInput.checked : false;
              usersCache[uid].profile = updatedProfile;
            }
            const rankText = currentUserIsAdmin ? " (Admin)" : (currentUserIsJuniorModerator ? " (J Moderator)" : (currentUserIsModerator ? " (Mod)" : ""));
            userInfo.textContent = newName + rankText;
            userInfo.classList.toggle("junior-moderator", currentUserIsJuniorModerator && !currentUserIsAdmin);
            await renderSidebarAccount(auth.currentUser);
            status.textContent = "Profile saved!";
            currentProfileDisplayName = newName;
            title.textContent = newName;
            handle.textContent = "@" + username;
            const usernameRainbowOn = savedUsernameRainbow;
            const bannerRainbowOn = perksFlag === true && bannerRainbowInput && bannerRainbowInput.checked;
            title.classList.toggle("chirp-rainbow-username", !!usernameRainbowOn && !savedUsernameGradientEnabled);
            handle.classList.toggle("chirp-rainbow-username", !!usernameRainbowOn && !savedUsernameGradientEnabled);
            title.classList.toggle("chirp-elite-glow", !!(perksFlag === true && usernameGlowInput && usernameGlowInput.checked));
            handle.classList.toggle("chirp-elite-glow", !!(perksFlag === true && usernameGlowInput && usernameGlowInput.checked));
            applyUsernameColor(title, uid, usersCache[uid] || data);
            applyUsernameColor(handle, uid, usersCache[uid] || data);
            refreshUsernameColorForUid(uid);
            banner.classList.toggle("chirp-rainbow-banner", !!bannerRainbowOn);
            renderProfileAvatarContent(avatar, newName, featuredBadgeName);
            banner.style.backgroundColor = newBannerColor;
            description.textContent = newDescription || "This user hasn't added a description yet.";
          } catch (err) {
            console.error("Could not save profile", err);
            status.className = "profile-status error";
            status.textContent = "Couldn't save profile: " + (err.code || err.message || "unknown error");
          } finally {
            save.disabled = false;
          }
        });
        editCard.appendChild(form);
        wrap.appendChild(editCard);
      }
    }

    function showBadgePermissionError(err, action, uid, badgeName) {
      console.error("Badge " + action + " failed:", err);
      const code = err && err.code ? err.code : "unknown error";
      const detail = err && err.message ? err.message : String(err || "No details supplied");
      alert(
        "Couldn't " + action + " the '" + badgeName + "' badge.\n\n" +
        "Firebase error: " + code + "\n" + detail + "\n\n" +
        "If this says PERMISSION_DENIED, your Realtime Database Rules are blocking writes to /userBadges/" + uid + ". " +
        "The HTML cannot override database security. Share your current Firebase Realtime Database Rules so they can be updated safely."
      );
    }

    async function verifyFreshRole(role) {
      const user = auth.currentUser;
      if (!user) return false;
      try {
        const snap = await db.ref((role === "admin" ? "admins/" : "moderators/") + user.uid).once("value");
        const allowed = snap.val() === true;
        if (role === "admin") currentUserIsAdmin = allowed;
        else currentUserIsModerator = allowed;
        return allowed;
      } catch (err) {
        console.warn("Could not verify current role", err);
        return false;
      }
    }

    async function renderModerationList() {
      if (!document.getElementById("chirp-moderation-row-layout")) {
        const moderationLayoutStyle = document.createElement("style");
        moderationLayoutStyle.id = "chirp-moderation-row-layout";
        moderationLayoutStyle.textContent = `
          #moderation-panel .mod-user .name.chirp-rainbow-username { color: transparent !important; -webkit-text-fill-color: transparent !important; }
          #moderation-panel .mod-actions button { margin: 0 !important; padding: 4px 10px !important; border: 0 !important; border-radius: 4px !important; cursor: pointer; font-size: 12px !important; white-space: nowrap; }
          #moderation-panel .badge-tools button { padding: 4px 7px !important; border: 0 !important; border-radius: 3px !important; cursor: pointer; font-size: 12px !important; white-space: nowrap; }
          @media (max-width: 1120px) {
            #moderation-panel .mod-user { flex-wrap: wrap !important; }
            #moderation-panel .mod-user-main { flex: 1 1 100% !important; width: 100% !important; }
            #moderation-panel .badge-tools { margin-left: auto !important; }
          }
          @media (max-width: 700px) {
            #moderation-panel .mod-user-main { flex-wrap: wrap !important; }
            #moderation-panel .mod-user-main .name { flex: 1 1 100% !important; max-width: 100% !important; }
            #moderation-panel .mod-actions { justify-content: flex-start !important; }
            #moderation-panel .badge-tools { flex-wrap: wrap !important; width: 100% !important; }
          }
        `;
        document.head.appendChild(moderationLayoutStyle);
      }
      moderationPanel.innerHTML = "<h2>Moderation</h2><p>Loading users…</p>";
      let users, admins, mods, assignedBadges, allPrivateChannels = {};
      try {
        const [usersSnap, adminsSnap, modsSnap, badgeSnap] = await Promise.all([
          db.ref("users").once("value"),
          db.ref("admins").once("value"),
          db.ref("moderators").once("value"),
          db.ref("userBadges").once("value")
        ]);
        users = usersSnap.val() || {};
        admins = adminsSnap.val() || {};
        mods = modsSnap.val() || {};
        assignedBadges = badgeSnap.val() || {};
        if (currentUserIsAdmin) {
          const privateChannelsSnap = await db.ref("privateChannels").once("value");
          allPrivateChannels = privateChannelsSnap.val() || {};
        }
      } catch (err) {
        console.error("Could not load moderation list:", err);
        moderationPanel.innerHTML = "<h2>Moderation</h2>";
        const error = document.createElement("p");
        error.style.color = "#ff8a80";
        error.textContent = "Couldn't load the user list from Firebase (" + (err.code || err.message || "unknown error") + "). Check your Realtime Database Rules.";
        moderationPanel.appendChild(error);
        return;
      }

      moderationPanel.innerHTML = "<h2>Moderation</h2>";
      let privateChannelSection = null;

      if (currentUserIsAdmin) {
        const channelSection = privateChannelSection = document.createElement("section");
        channelSection.className = "mod-private-channel-tools";
        channelSection.style.cssText = "margin:4px 0 18px;padding:12px 0 14px;border-bottom:1px solid #30343b;";
        const channelHeading = document.createElement("h3");
        channelHeading.textContent = "Clans";
        channelHeading.style.cssText = "margin:0 0 4px;font-size:16px;color:#eee;";
        const channelHint = document.createElement("p");
        channelHint.textContent = "See clan temporarily adds you as a member. Your temporary membership is removed when you leave the clan.";
        channelHint.style.cssText = "margin:0 0 10px;color:#9ba3ad;font-size:13px;line-height:1.4;";
        channelSection.append(channelHeading, channelHint);
        const channelList = document.createElement("div");
        channelList.className = "mod-private-channel-list";
        const channelEntries = Object.entries(allPrivateChannels).filter(([, channel]) => channel && typeof channel === "object");
        if (!channelEntries.length) {
          const empty = document.createElement("p");
          empty.textContent = "No clans have been created yet.";
          empty.style.cssText = "margin:8px 0 0;color:#888;font-size:13px;";
          channelList.appendChild(empty);
        } else {
          channelEntries.forEach(([channelId, channel]) => {
            const row = document.createElement("div");
            row.className = "mod-private-channel-row";
            row.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:12px;padding:9px 10px;margin-top:6px;background:#16191f;border:1px solid #292e36;border-radius:7px;";
            const details = document.createElement("div");
            details.style.cssText = "min-width:0;display:flex;flex-direction:column;gap:3px;";
            const name = document.createElement("strong");
            name.textContent = "# " + String(channel.name || "private");
            name.style.cssText = "font-size:14px;color:#eee;overflow-wrap:anywhere;";
            const ownerUser = channel.owner && users[channel.owner] ? users[channel.owner] : null;
            const owner = document.createElement("span");
            owner.textContent = "Leader: " + (ownerUser ? displayNameFromUser(ownerUser, channel.owner) : "unknown");
            owner.style.cssText = "font-size:12px;color:#929aa5;";
            details.append(name, owner);
            const seeButton = document.createElement("button");
            seeButton.type = "button";
            seeButton.className = "btn-see-channel";
            seeButton.textContent = "See clan";
            seeButton.style.cssText = "flex:0 0 auto;border:0;border-radius:5px;padding:7px 11px;background:#286b9e;color:#fff;font:inherit;font-size:12px;font-weight:600;cursor:pointer;";
            seeButton.addEventListener("mouseenter", () => { seeButton.style.backgroundColor = "#347fb5"; });
            seeButton.addEventListener("mouseleave", () => { seeButton.style.backgroundColor = "#286b9e"; });
            seeButton.addEventListener("click", async () => {
              seeButton.disabled = true;
              seeButton.textContent = "Opening…";
              await seePrivateChannelAsAdmin(channelId);
              if (seeButton.isConnected) {
                seeButton.disabled = false;
                seeButton.textContent = "See clan";
              }
            });
            row.append(details, seeButton);
            channelList.appendChild(row);
          });
        }
        channelSection.appendChild(channelList);
      }

      const toolbar = document.createElement("div");
      toolbar.className = "mod-toolbar";
      const searchInput = document.createElement("input");
      searchInput.type = "search"; searchInput.placeholder = "Search username or UID…"; searchInput.setAttribute("aria-label", "Search moderation users");
      toolbar.prepend(searchInput); moderationPanel.appendChild(toolbar);
      searchInput.addEventListener("input", () => {
        const q = searchInput.value.trim().toLowerCase();
        moderationPanel.querySelectorAll(".mod-user").forEach(item => {
          item.style.display = !q || (item.dataset.search || "").includes(q) ? "" : "none";
        });
      });

      Object.entries(users).forEach(([uid, u]) => {
        const div = document.createElement("div");
        div.className = "mod-user";
        div.style.cssText = "display:flex;flex-direction:row;align-items:center;justify-content:space-between;gap:12px;flex-wrap:nowrap;min-width:0;width:100%;padding:10px 8px;background:#1a1a1a;border-radius:6px;margin-bottom:8px;";
        div.dataset.search = (String(uid) + " " + displayNameFromUser(u, uid) + " " + String(u.username || "")).toLowerCase();
        const isAdmin = !!admins[uid];
        const isMod = !!mods[uid];
        const isJuniorModerator = !!(assignedBadges[uid] && assignedBadges[uid]["Junior Moderator"] === true);
        const isBanned = u.banned === true;
        let rankClass = isAdmin ? "admin" : (isJuniorModerator ? "junior-moderator" : (isMod ? "mod" : ""));
        let rankText = isAdmin ? "(Admin)" : (isJuniorModerator ? "(J Moderator)" : (isMod ? "(Mod)" : ""));
        const label = displayNameFromUser(u, uid);
        const nameBtn = document.createElement("button");
        nameBtn.type = "button";
        nameBtn.className = "name username-link " + rankClass;
        nameBtn.textContent = label + " " + rankText + (isBanned ? " (Banned)" : "") + (u && u.online ? " • online" : "");
        applyUsernameColor(nameBtn, uid, u);
        nameBtn.addEventListener("click", () => openUserProfile(uid));
        const mainRow = document.createElement("div");
        mainRow.className = "mod-user-main";
        mainRow.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:12px;flex:1 1 auto;flex-wrap:nowrap;min-width:0;width:auto;";
        nameBtn.style.cssText = "flex:0 1 32%;min-width:150px;max-width:32%;text-align:left;overflow-wrap:anywhere;";
        const actions = document.createElement("span");
        actions.className = "mod-actions";
        actions.style.cssText = "display:flex;align-items:center;justify-content:center;flex:1 1 auto;flex-wrap:wrap;gap:5px;margin-left:0;min-width:0;";
        mainRow.append(nameBtn, actions);
        div.appendChild(mainRow);

        if (currentUserIsAdmin) {
          const badgeTools = document.createElement("div");
          badgeTools.className = "badge-tools";
          badgeTools.style.cssText = "display:flex;align-items:center;justify-content:flex-end;gap:5px;flex:0 0 auto;flex-wrap:nowrap;width:auto;margin:0;padding:0;border:0;";
          const badgeSelect = document.createElement("select");
          badgeSelect.setAttribute("aria-label", "Choose badge");
          badgeSelect.title = "Choose a badge to award. Hover over an option to see its earning requirement.";
          badgeSelect.style.cssText = "flex:0 0 96px;width:96px;min-width:86px;max-width:110px;";
          Object.keys(BADGES).filter(name => name !== "Beta Tester" && name !== "Halloween").forEach(name => {
            const option = document.createElement("option");
            option.value = name;
            option.textContent = (BADGES[name] && BADGES[name].label) || name;
            if (BADGES[name] && BADGES[name].description) option.title = BADGES[name].description;
            badgeSelect.appendChild(option);
          });
          const giveBtn = document.createElement("button");
          giveBtn.className = "btn-badge";
          giveBtn.textContent = "Give badge";
          giveBtn.onclick = async () => {
            if (!(await verifyFreshRole("admin"))) {
              alert("Only verified admins can give badges.");
              return;
            }
            const badgeName = badgeSelect.value;
            giveBtn.disabled = true;
            removeBtn.disabled = true;
            try {
              await db.ref("userBadges/" + uid + "/" + badgeName).set(true);
              
              alert("Gave the '" + BADGES[badgeName].label + "' badge.");
              await renderModerationList();
            } catch (err) {
              showBadgePermissionError(err, "give", uid, BADGES[badgeName].label);
              giveBtn.disabled = false;
              removeBtn.disabled = false;
            }
          };
          const removeBtn = document.createElement("button");
          removeBtn.className = "btn-remove-badge";
          removeBtn.textContent = "Remove badge";
          removeBtn.onclick = async () => {
            if (!(await verifyFreshRole("admin"))) {
              alert("Only verified admins can remove badges.");
              return;
            }
            const badgeName = badgeSelect.value;
            if (badgeName === "Admin" && isAdmin) {
              alert("The Admin badge is automatic while this user is an admin.");
              return;
            }
            if (badgeName === "Moderator" && isMod) {
              alert("The Moderator badge is automatic while this user is a moderator.");
              return;
            }
            giveBtn.disabled = true;
            removeBtn.disabled = true;
            try {
              await db.ref("userBadges/" + uid + "/" + badgeName).remove();
              
              alert("Removed the '" + BADGES[badgeName].label + "' badge, if it was assigned.");
              await renderModerationList();
            } catch (err) {
              showBadgePermissionError(err, "remove", uid, BADGES[badgeName].label);
              giveBtn.disabled = false;
              removeBtn.disabled = false;
            }
          };
          badgeTools.append(badgeSelect, giveBtn, removeBtn);
          div.appendChild(badgeTools);
        }

        const isMuted = Number(u.mutedUntil || 0) > Date.now();
        if (isAdmin) {
          if (currentUserIsAdmin && isMuted) {
            const unmuteBtn = document.createElement("button");
            unmuteBtn.className = "btn-unban";
            unmuteBtn.textContent = "Unmute";
            unmuteBtn.title = "Admins may unmute admin accounts, but cannot mute or ban them.";
            unmuteBtn.onclick = () => unmuteUser(uid);
            actions.appendChild(unmuteBtn);
          }
        } else if ((currentUserIsAdmin || currentUserIsModerator) && !isBanned) {
          const muteBtn = document.createElement("button");
          muteBtn.className = "btn-mute";
          muteBtn.textContent = isMuted ? "Unmute" : "Mute";
          muteBtn.title = isMuted ? "Remove this user's mute" : "Choose a mute duration in minutes";
          muteBtn.onclick = () => isMuted ? unmuteUser(uid) : promptMuteUser(uid);
          actions.appendChild(muteBtn);
        }

        if (!isAdmin && (currentUserIsAdmin || (currentUserIsModerator && !isMod))) {
          const banBtn = document.createElement("button");
          banBtn.className = isBanned ? "btn-unban" : "btn-ban";
          banBtn.textContent = isBanned ? "Unban" : "Ban";
          banBtn.onclick = () => toggleBan(uid, isBanned);
          actions.appendChild(banBtn);
        }

        if (currentUserIsAdmin && !isAdmin) {
          const juniorBtn = document.createElement("button");
          juniorBtn.className = isJuniorModerator ? "btn-demod" : "btn-mod";
          juniorBtn.textContent = isJuniorModerator ? "Remove Junior Moderator" : "Add Junior Moderator";
          juniorBtn.onclick = async () => {
            if (!(await verifyFreshRole("admin"))) { alert("Only verified admins can change Junior Moderator status."); return; }
            juniorBtn.disabled = true;
            try {
              const ref = db.ref("userBadges/" + uid + "/Junior Moderator");
              if (isJuniorModerator) {
                await ref.remove();
                
                alert("Junior Moderator removed.");
              } else {
                await ref.set(true);
                
                alert("Junior Moderator added.");
              }
              await renderModerationList();
              loadOnlineUsers();
            } catch (err) {
              showBadgePermissionError(err, isJuniorModerator ? "remove" : "give", uid, "J Moderator");
              juniorBtn.disabled = false;
            }
          };
          actions.appendChild(juniorBtn);
        }

        if (currentUserIsAdmin && !isAdmin) {
          const modBtn = document.createElement("button");
          modBtn.className = isMod ? "btn-demod" : "btn-mod";
          modBtn.textContent = isMod ? "Remove Mod" : "Make Moderator";
          modBtn.onclick = () => toggleModerator(uid, isMod);
          actions.appendChild(modBtn);
        }

        moderationPanel.appendChild(div);
      });

      if (privateChannelSection) moderationPanel.appendChild(privateChannelSection);
      if (currentUserIsAdmin) {
        const eventSection = document.createElement("section");
        eventSection.style.cssText = "margin:18px 0 4px;padding:14px 0 4px;border-top:1px solid #30343b;";
        const eventTitle = document.createElement("h3");
        eventTitle.textContent = "Seasonal events";
        eventTitle.style.cssText = "margin:0 0 6px;color:#eee;font-size:16px;";
        const eventHint = document.createElement("p");
        eventHint.textContent = "Only one seasonal event can be active at a time. The Market channel appears while an event is active.";
        eventHint.style.cssText = "margin:0 0 10px;color:#9ba3ad;font-size:13px;line-height:1.45;";
        const eventButton = document.createElement("button");
        eventButton.type = "button";
        eventButton.textContent = halloweenEventEnabled ? "Turn OFF Halloween Event" : "Turn ON Halloween Event";
        eventButton.style.cssText = "border:0;border-radius:6px;padding:9px 13px;margin:0 8px 8px 0;background:" + (halloweenEventEnabled ? "#943d35" : "#286b9e") + ";color:#fff;font-weight:700;cursor:pointer;";
        eventButton.addEventListener("click", async () => {
          if (!(await verifyFreshRole("admin"))) { alert("Only admins can control the Halloween event."); return; }
          const next = !halloweenEventEnabled;
          if (!confirm((next ? "Turn ON" : "Turn OFF") + " the Halloween event?")) return;
          eventButton.disabled = true;
          try {
            await setHalloweenEventEnabled(next);
            await renderModerationList();
          } catch (err) {
            console.error("Could not change Halloween event state:", err);
            alert("Couldn't update the Halloween event: " + (err.code || err.message || "unknown error"));
            eventButton.disabled = false;
          }
        });
        const thanksgivingButton = document.createElement("button");
        thanksgivingButton.type = "button";
        thanksgivingButton.textContent = thanksgivingEventEnabled ? "Turn OFF Thanksgiving Event" : "Turn ON Thanksgiving Event";
        thanksgivingButton.style.cssText = "border:0;border-radius:6px;padding:9px 13px;margin:0 8px 8px 0;background:" + (thanksgivingEventEnabled ? "#943d35" : "#80602a") + ";color:#fff;font-weight:700;cursor:pointer;";
        thanksgivingButton.addEventListener("click", async () => {
          if (!(await verifyFreshRole("admin"))) { alert("Only admins can control the Thanksgiving event."); return; }
          const next = !thanksgivingEventEnabled;
          if (!confirm((next ? "Turn ON" : "Turn OFF") + " the Thanksgiving event? Daily claims and purchases will " + (next ? "be enabled." : "stop."))) return;
          thanksgivingButton.disabled = true;
          try {
            await setThanksgivingEventEnabled(next);
            await renderModerationList();
          } catch (err) {
            console.error("Could not change Thanksgiving event state:", err);
            alert("Couldn't update the Thanksgiving event: " + (err.code || err.message || "unknown error"));
            thanksgivingButton.disabled = false;
          }
        });
        const christmasButton = document.createElement("button");
        christmasButton.type = "button";
        christmasButton.textContent = christmasEventEnabled ? "Turn OFF Christmas Event" : "Turn ON Christmas Event";
        christmasButton.style.cssText = "border:0;border-radius:6px;padding:9px 13px;margin:0 8px 8px 0;background:" + (christmasEventEnabled ? "#943d35" : "#276b45") + ";color:#fff;font-weight:700;cursor:pointer;";
        christmasButton.addEventListener("click", async () => {
          if (!(await verifyFreshRole("admin"))) { alert("Only admins can control the Christmas event."); return; }
          const next = !christmasEventEnabled;
          if (!confirm((next ? "Turn ON" : "Turn OFF") + " the Christmas event? Daily claims and wheel spins will " + (next ? "be enabled." : "stop."))) return;
          christmasButton.disabled = true;
          try {
            await setChristmasEventEnabled(next);
            await renderModerationList();
          } catch (err) {
            console.error("Could not change Christmas event state:", err);
            alert("Couldn't update the Christmas event: " + (err.code || err.message || "unknown error"));
            christmasButton.disabled = false;
          }
        });
        eventSection.append(eventTitle, eventHint, eventButton, thanksgivingButton, christmasButton);
        moderationPanel.appendChild(eventSection);
      }
    }

    async function promptMuteUser(uid) {
      const actor = auth.currentUser;
      if (!actor) return;
      const isAdminActor = await verifyFreshRole("admin");
      const isJuniorActor = !isAdminActor && await checkIfJuniorModerator(actor.uid);
      const isModActor = !isAdminActor && !isJuniorActor && await verifyFreshRole("moderator");
      if (!isAdminActor && !isModActor && !isJuniorActor) return;
      if (isJuniorActor) {
        await muteUser(uid, 5);
        return;
      }
      const answer = prompt("Mute this user for how many minutes?", "5");
      if (answer === null) return;
      const minutes = Number(answer.trim());
      if (!Number.isFinite(minutes) || minutes <= 0 || !Number.isInteger(minutes)) {
        alert("Enter a whole number of minutes greater than zero.");
        return;
      }
      if (minutes > 10080) {
        alert("The maximum mute duration is 10,080 minutes (7 days).");
        return;
      }
      await muteUser(uid, minutes);
    }

    async function muteUser(uid, minutes = 5) {
      const actor = auth.currentUser;
      if (!actor || !uid || uid === actor.uid) return false;
      const isAdminActor = await verifyFreshRole("admin");
      const isJuniorActor = !isAdminActor && await checkIfJuniorModerator(actor.uid);
      const isModActor = !isAdminActor && !isJuniorActor && await verifyFreshRole("moderator");
      if (!isAdminActor && !isModActor && !isJuniorActor) {
        alert("Your moderator permissions could not be verified.");
        return false;
      }
      try {
        const [adminSnap, juniorTargetSnap] = await Promise.all([
          db.ref("admins/" + uid).once("value"),
          db.ref("userBadges/" + uid + "/Junior Moderator").once("value")
        ]);
        if (adminSnap.val() === true) {
          alert("Admin accounts cannot be muted. Admins can only be unmuted by an admin.");
          return false;
        }
        if (isJuniorActor && juniorTargetSnap.val() === true) {
          alert("Junior Moderators cannot mute other Junior Moderators.");
          return false;
        }
        const requestedMinutes = Number(minutes);
        if (!isJuniorActor && (!Number.isFinite(requestedMinutes) || requestedMinutes <= 0 || requestedMinutes > 10080 || !Number.isInteger(requestedMinutes))) {
          alert("Mute duration must be a whole number between 1 and 10,080 minutes.");
          return false;
        }
        const durationMinutes = isJuniorActor ? 5 : requestedMinutes;
        const until = Date.now() + durationMinutes * 60 * 1000;
        await db.ref("users/" + uid + "/mutedUntil").set(until);
        alert("User muted for " + durationMinutes + " minute(s).");
        if (moderationPanel.classList.contains("active")) renderModerationList();
        return true;
      } catch (err) {
        console.error("Could not mute user:", err);
        alert("Couldn't mute this user: " + (err.code || err.message || "unknown error"));
        return false;
      }
    }

    async function unmuteUser(uid) {
      const isAdminActor = await verifyFreshRole("admin");
      const isModActor = isAdminActor ? false : await verifyFreshRole("moderator");
      if (!isAdminActor && !isModActor) { alert("Your moderator permissions could not be verified."); return; }
      try {
        const adminSnap = await db.ref("admins/" + uid).once("value");
        const targetIsAdmin = adminSnap.val() === true;
        if (targetIsAdmin && !currentUserIsAdmin) {
          alert("Only an admin can unmute an admin account.");
          return;
        }
        await db.ref("users/" + uid + "/mutedUntil").set(0);
        
        alert("User unmuted.");
        renderModerationList();
      } catch (err) {
        console.error("Could not unmute user:", err);
        alert("Couldn't unmute this user: " + (err.code || err.message || "unknown error"));
      }
    }

    async function toggleBan(uid, currentlyBanned) {
      const isAdminActor = await verifyFreshRole("admin");
      const isModActor = isAdminActor ? false : await verifyFreshRole("moderator");
      if (!isAdminActor && !isModActor) { alert("Your moderation permissions could not be verified."); return; }
      try {
        const adminSnap = await db.ref("admins/" + uid).once("value");
        if (adminSnap.val() === true) {
          alert("Admin accounts cannot be banned through chat moderation.");
          return;
        }
        const modSnap = await db.ref("moderators/" + uid).once("value");
        if (!isAdminActor && modSnap.val() === true) {
          alert("Moderators cannot ban other moderators.");
          return;
        }
        if (currentlyBanned) {
          await db.ref().update({
            ["users/" + uid + "/banned"]: false,
            ["users/" + uid + "/online"]: false
          });
          const deviceSnap = await db.ref("users/" + uid + "/deviceId").once("value");
          if (deviceSnap.val()) await db.ref("bannedDevices/" + deviceSnap.val()).remove();
          await db.ref().update({
            ["users/" + uid + "/banReason"]: null,
            ["users/" + uid + "/bannedAt"]: null,
            ["users/" + uid + "/bannedBy"]: null
          });
          alert("User unbanned.");
        } else {
          const enteredReason = prompt("Enter the reason for this ban (required, 3–500 characters):");
          if (enteredReason === null) return;
          const banReason = enteredReason.trim();
          if (banReason.length < 3 || banReason.length > 500) {
            alert("Please enter a ban reason between 3 and 500 characters.");
            return;
          }
          if (!confirm("Ban this user? They will be signed out and cannot log back in.\n\nReason: " + banReason)) return;
          const actor = auth.currentUser;
          if (!actor || !(await verifyFreshRole(isAdminActor ? "admin" : "moderator"))) {
            alert("Your moderation permissions could not be verified. No ban was applied.");
            return;
          }
          await db.ref().update({
            ["users/" + uid + "/banned"]: true,
            ["users/" + uid + "/banReason"]: banReason,
            ["users/" + uid + "/bannedAt"]: Date.now(),
            ["users/" + uid + "/bannedBy"]: actor.uid,
            ["users/" + uid + "/online"]: false,
            ["users/" + uid + "/lastSeen"]: Date.now()
          });
          const deviceSnap = await db.ref("users/" + uid + "/deviceId").once("value");
          if (deviceSnap.val()) await db.ref("bannedDevices/" + deviceSnap.val()).set(true);
          alert("User banned. Reason: " + banReason);
        }
        renderModerationList();
      } catch (err) {
        console.error("Could not change ban status:", err);
        alert("Couldn't change ban status: " + (err.code || err.message || "unknown error"));
      }
    }

    async function toggleModerator(uid, currentlyMod) {
      if (!(await verifyFreshRole("admin"))) { alert("Only verified admins can change moderator status."); return; }
      if (currentlyMod) {
        if (confirm("Remove moderator status?")) {
          await db.ref("moderators/" + uid).remove();
          
          alert("Moderator removed.");
        }
      } else {
        if (confirm("Make this user a moderator?")) {
          await db.ref("moderators/" + uid).set(true);
          
          alert("User is now a moderator.");
        }
      }
      renderModerationList();
    }


    function setReplyTarget(target) {
      replyTarget = target || null;
      const preview = document.getElementById("reply-preview");
      if (!preview) return;
      if (!replyTarget) {
        preview.classList.add("hidden");
        document.getElementById("reply-preview-user").textContent = "";
        document.getElementById("reply-preview-text").textContent = "";
        return;
      }
      document.getElementById("reply-preview-user").textContent = replyTarget.user || "User";
      document.getElementById("reply-preview-text").textContent = String(replyTarget.text || "").replace(/\s+/g, " ").slice(0, 140);
      preview.classList.remove("hidden");
      document.getElementById("message-input").focus();
    }

    document.getElementById("cancel-reply").addEventListener("click", () => setReplyTarget(null));

    function ensureInlineMediaStyles() {
      if (document.getElementById("chirp-inline-media-styles")) return;
      const style = document.createElement("style");
      style.id = "chirp-inline-media-styles";
      style.textContent = `
        .message-text .chirp-image-link { display:block; width:fit-content; max-width:min(100%,420px); margin:8px 0; }
        .message-text .chirp-inline-image { display:block; max-width:min(100%,420px); max-height:340px; width:auto; height:auto; object-fit:contain; border-radius:9px; border:1px solid rgba(255,255,255,.14); }
        .message-text .chirp-image-fallback { color:#8dbbff; overflow-wrap:anywhere; }
      `;
      document.head.appendChild(style);
    }

    function appendMessageText(target, rawText) {
      ensureInlineMediaStyles();
      const text = String(rawText || "");
      const tokenRegex = /(data:image\/(?:png|jpe?g|gif|webp|avif|bmp);base64,[A-Za-z0-9+/=]+|https?:\/\/[^\s<>"']+|@[A-Za-z0-9_]{3,16}\b)/gi;
      let last = 0;
      let match;
      const appendImage = (src, alt, href) => {
        const image = document.createElement("img");
        image.className = "chirp-inline-image";
        image.src = src;
        image.alt = alt || "Shared image";
        image.loading = "lazy";
        image.decoding = "async";
        image.referrerPolicy = "no-referrer";
        image.draggable = false;
        image.addEventListener("error", () => {
          const fallback = document.createElement("span");
          fallback.className = "chirp-image-fallback";
          fallback.textContent = href || "[Image could not be loaded]";
          if (href) {
            const link = document.createElement("a");
            link.href = href;
            link.target = "_blank";
            link.rel = "noopener noreferrer nofollow";
            link.textContent = href;
            fallback.replaceChildren(link);
          }
          image.replaceWith(fallback);
        }, { once: true });
        if (href) {
          const link = document.createElement("a");
          link.className = "chirp-image-link";
          link.href = href;
          link.target = "_blank";
          link.rel = "noopener noreferrer nofollow";
          link.title = "Open image in a new tab";
          link.appendChild(image);
          target.appendChild(link);
        } else {
          target.appendChild(image);
        }
      };
      while ((match = tokenRegex.exec(text)) !== null) {
        if (match.index > last) target.appendChild(document.createTextNode(text.slice(last, match.index)));
        const token = match[0];
        if (/^data:image\//i.test(token)) {
          appendImage(token, "Shared image", null);
        } else if (/^https?:\/\//i.test(token)) {
          let urlText = token;
          let trailing = "";
          while (/[.,!?;:]$/.test(urlText)) {
            trailing = urlText.slice(-1) + trailing;
            urlText = urlText.slice(0, -1);
          }
          while (urlText.endsWith(")") && (urlText.match(/\(/g) || []).length < (urlText.match(/\)/g) || []).length) {
            trailing = ")" + trailing;
            urlText = urlText.slice(0, -1);
          }
          let parsedUrl = null;
          try { parsedUrl = new URL(urlText); } catch (_) { parsedUrl = null; }
          if (!parsedUrl || (parsedUrl.protocol !== "https:" && parsedUrl.protocol !== "http:")) {
            target.appendChild(document.createTextNode(token));
          } else {
            const isKnownImageHost = /(^|\.)encrypted-tbn0\.gstatic\.com$/i.test(parsedUrl.hostname) || /(^|\.)images\.unsplash\.com$/i.test(parsedUrl.hostname) || /(^|\.)i\.imgur\.com$/i.test(parsedUrl.hostname);
            const isDirectImage = /\.(?:png|jpe?g|gif|webp|avif|bmp)$/i.test(parsedUrl.pathname) || isKnownImageHost;
            if (isDirectImage) {
              appendImage(parsedUrl.href, "Shared image", parsedUrl.href);
            } else {
              const link = document.createElement("a");
              link.href = parsedUrl.href;
              link.target = "_blank";
              link.rel = "noopener noreferrer nofollow";
              link.textContent = urlText;
              target.appendChild(link);
            }
          }
          if (trailing) target.appendChild(document.createTextNode(trailing));
        } else {
          const mention = document.createElement("span");
          mention.className = "mention";
          mention.textContent = token;
          target.appendChild(mention);
        }
        last = tokenRegex.lastIndex;
      }
      if (last < text.length) target.appendChild(document.createTextNode(text.slice(last)));
    }

    function findMentionTargets(text) {
      const targets = new Set();
      const regex = /@([A-Za-z0-9_]{3,16})\b/g;
      let match;
      while ((match = regex.exec(text)) !== null) {
        const sought = match[1].toLowerCase();
        for (const [uid, record] of Object.entries(usersCache)) {
          if (uid !== (auth.currentUser && auth.currentUser.uid) && String(record.username || "").toLowerCase() === sought) {
            targets.add(uid);
          }
        }
      }
      return [...targets];
    }

    function jumpToChannel(channel) {
      const button = document.querySelector('.channel[data-channel="' + channel + '"]');
      if (button) button.click();
    }
function enablePingNotifications() {}
    function showPingToast(msg, channel) {
      const container = document.getElementById("ping-toast-container");
      if (!container) return;
      const toast = document.createElement("button");
      toast.type = "button";
      toast.className = "ping-toast";
      const title = document.createElement("strong");
      title.textContent = "YOU WERE PINGED · #" + channel;
      const body = document.createElement("span");
      body.textContent = (msg.user || msg.username || "Someone") + ": " + String(msg.text || "").slice(0, 150);
      toast.append(title, body);
      toast.addEventListener("click", () => {
        jumpToChannel(channel);
        toast.remove();
      });
      container.appendChild(toast);
      while (container.children.length > 4) container.firstElementChild.remove();
      window.setTimeout(() => toast.remove(), 10000);
    }

    function stopPingListeners() {
      Object.values(pingListeners).forEach(ref => ref.off());
      pingListeners = {};
    }

    function startPingListeners(uid) {
      stopPingListeners();
      if (!uid) return;
      pingSessionStartedAt = Date.now();
      PUBLIC_CHANNELS.forEach(channel => {
        const ref = db.ref("messages/" + channel).limitToLast(50);
        pingListeners[channel] = ref;
        ref.on("child_added", snapshot => {
          const msg = snapshot.val();
          if (!msg || msg.uid === uid || !msg.mentions) return;
          if (msg.timestamp && msg.timestamp < pingSessionStartedAt) return;
          const mentionedUids = Array.isArray(msg.mentions)
            ? msg.mentions
            : (typeof msg.mentions === "object" ? Object.values(msg.mentions) : []);
          if (mentionedUids.includes(uid)) showPingToast(msg, channel);
        }, err => console.warn("Could not listen for pings in #" + channel, err));
      });
    }

    function addMessage(msg, isOwn, key) {
      if (key && Array.from(messagesDiv.querySelectorAll(".message")).some(el => el.dataset.key === String(key))) return;
      const div = document.createElement("div");
      div.className = "message " + (isOwn ? "own" : "other");
      div.dataset.key = key;
      div.dataset.channel = currentChannel;
      div.dataset.uid = msg.uid || "";
      const meta = document.createElement("div");
      meta.className = "meta";
      const name = document.createElement("button");
      name.type = "button";
      name.className = "username-link";
      name.textContent = msg.user || msg.username || "User";
      if (msg.uid) name.addEventListener("click", () => openUserProfile(msg.uid));
      meta.appendChild(name);
      makeMessageClanLabels(msg.uid).forEach(clanLabel => name.insertAdjacentElement("afterend", clanLabel));
      (async () => {
        let isAdmin = msg.admin === true;
        let isMod = msg.mod === true;
        if (auth.currentUser && msg.uid === auth.currentUser.uid) {
          isAdmin = currentUserIsAdmin;
          isMod = currentUserIsModerator;
        }
        if (msg.uid) {
          const [adminFlag, modFlag, juniorFlag, authorPerks] = await Promise.all([
            readRoleFlag("admins/" + msg.uid),
            readRoleFlag("moderators/" + msg.uid),
            readRoleFlag("userBadges/" + msg.uid + "/Junior Moderator"),
            hasAdminElitePerks(msg.uid)
          ]);
          if (adminFlag !== null) isAdmin = adminFlag;
          if (modFlag !== null) isMod = modFlag;
          name.classList.toggle("junior-moderator", juniorFlag === true && !isAdmin);
          applyUsernameColor(name, msg.uid, usersCache[msg.uid]);
        }
        const authorBadges = await appendBadges(meta, msg.uid, isAdmin, isMod);
        if (msg.uid) applyUsernameColor(name, msg.uid, usersCache[msg.uid]);
        if (msg.uid && await hasAdminElitePerks(msg.uid)) {
          applyUsernameColor(name, msg.uid, usersCache[msg.uid]);
          let authorData = usersCache[msg.uid];
          if (!authorData) {
            const authorSnap = await db.ref("users/" + msg.uid).once("value");
            authorData = authorSnap.val() || {};
            usersCache[msg.uid] = authorData;
          }
          const selectedMessageColor = authorData.profile && authorData.profile.messageColor;
          if (typeof selectedMessageColor === "string" && /^#[0-9a-fA-F]{6}$/.test(selectedMessageColor)) {
            text.style.color = selectedMessageColor;
          }
        }
      })().catch(err => console.error("Could not render chat badges or administrator message color:", err));
      const time = document.createElement("span");
      time.className = "message-time";
      time.textContent = new Date(msg.timestamp || Date.now()).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
      meta.appendChild(time);
      const text = document.createElement("div");
      text.className = "message-text";

      if (msg.replyTo && msg.replyTo.text) {
        const quote = document.createElement("button");
        quote.type = "button";
        quote.className = "reply-quote";
        const quotedUser = document.createElement("strong");
        quotedUser.textContent = msg.replyTo.user || "User";
        if (msg.replyTo.uid) applyUsernameColor(quotedUser, msg.replyTo.uid, usersCache[msg.replyTo.uid]);
        const quotedText = document.createElement("span");
        quotedText.textContent = String(msg.replyTo.text).replace(/\s+/g, " ").slice(0, 140);
        quote.append(quotedUser, quotedText);
        quote.title = "Jump to the replied-to message";
        quote.addEventListener("click", () => {
          const targetChannel = msg.replyTo.channel || currentChannel;
          if (targetChannel !== currentChannel) {
            jumpToChannel(targetChannel);
            window.setTimeout(() => highlightOriginalMessage(msg.replyTo.key), 300);
          } else {
            highlightOriginalMessage(msg.replyTo.key);
          }
        });
        div.appendChild(quote);
      }
      appendMessageText(text, msg.text);
      div.append(meta, text);

      const replyBtn = document.createElement("button");
      replyBtn.className = "reply-btn";
      replyBtn.type = "button";
      replyBtn.textContent = "↩ Reply";
      replyBtn.addEventListener("click", () => setReplyTarget({
        key,
        channel: currentChannel,
        user: msg.user || msg.username || "User",
        text: String(msg.text || "").slice(0, 140)
      }));
      const actions = document.createElement("div");
      actions.className = "message-actions";
      actions.append(replyBtn);
      if (currentChannel === "leaks" ? currentUserIsAdmin : (isOwn || currentUserIsAdmin || currentUserIsModerator)) {
        const del = document.createElement("button");
        del.className = "delete-btn";
        del.type = "button";
        del.textContent = "Delete";
        del.title = isOwn ? "Delete your message" : "Delete message (mod)";
        del.onclick = async () => {
          if (!confirm("Delete this message?")) return;
          try {
            await db.ref("messages/" + currentChannel + "/" + key).remove();
          } catch (err) {
            console.error("Delete failed:", err);
            alert("Couldn't delete message. " + (err.code === "PERMISSION_DENIED" ? "Firebase rules blocked the delete. Publish the rules again." : (err.message || "unknown error")));
          }
        };
        actions.appendChild(del);
      }
      div.appendChild(actions);

      messagesDiv.appendChild(div);
      messagesDiv.scrollTop = messagesDiv.scrollHeight;
    }

    function highlightOriginalMessage(key) {
      if (!key) return;
      const original = [...messagesDiv.querySelectorAll(".message")].find(el => el.dataset.key === key);
      if (!original) return;
      original.scrollIntoView({ behavior: "smooth", block: "center" });
      original.classList.add("message-jump-highlight");
      window.setTimeout(() => original.classList.remove("message-jump-highlight"), 1600);
    }

    const MAX_CHANNEL_MESSAGES = 20;
    const historyTrimTimers = Object.create(null);
    const historyTrimRunning = Object.create(null);
    const historyTrimPending = Object.create(null);

    function isHistoryLimitedChannel(channel) {
      return channel === "general" || channel === "leaks" || !!privateChannels[channel];
    }

    async function trimChannelHistory(channel) {
      if (!isHistoryLimitedChannel(channel)) return;
      if (historyTrimRunning[channel]) {
        historyTrimPending[channel] = true;
        return;
      }

      historyTrimRunning[channel] = true;
      try {
        do {
          historyTrimPending[channel] = false;
          const channelRef = db.ref("messages/" + channel);
          const snapshot = await channelRef.once("value");
          const keys = [];
          snapshot.forEach(child => keys.push(child.key));
          const excess = keys.length - MAX_CHANNEL_MESSAGES;
          if (excess > 0) {
            await Promise.all(keys.slice(0, excess).map(key => channelRef.child(key).remove()));
          }
        } while (historyTrimPending[channel]);
      } catch (err) {
        console.warn("Could not trim message history for channel " + channel + ":", err);
      } finally {
        delete historyTrimRunning[channel];
        if (historyTrimPending[channel]) scheduleChannelHistoryTrim(channel);
      }
    }

    function scheduleChannelHistoryTrim(channel) {
      if (!isHistoryLimitedChannel(channel)) return;
      if (historyTrimTimers[channel]) window.clearTimeout(historyTrimTimers[channel]);
      historyTrimTimers[channel] = window.setTimeout(() => {
        delete historyTrimTimers[channel];
        trimChannelHistory(channel);
      }, 100);
    }

    function addMessageWithHistoryLimit(channel, payload, messageKey) {
      return new Promise((resolve, reject) => {
        const channelRef = db.ref("messages/" + channel);
        const newKey = messageKey || channelRef.push().key;
        channelRef.transaction((currentMessages) => {
          const nextMessages = Object.assign({}, currentMessages || {});
          nextMessages[newKey] = payload;
          const keys = Object.keys(nextMessages).sort();
          while (keys.length > MAX_CHANNEL_MESSAGES) {
            delete nextMessages[keys.shift()];
          }
          return nextMessages;
        }, (error, committed, snapshot) => {
          if (error) {
            reject(error);
          } else if (!committed) {
            reject(new Error("Message save was not committed."));
          } else {
            resolve({ key: newKey, snapshot });
          }
        }, false);
      });
    }

    let messagesRef = null;
    function loadMessages() {
      if (messagesRef) messagesRef.off();
      if (currentChannel === "leaderboard") {
        showLeaderboardPanel();
        return;
      }
      if (currentChannel === "clans") {
        showClansPanel();
        return;
      }
      stopLeaderboardWatcher();
      messagesDiv.innerHTML = "";
      const channel = currentChannel;
      messagesRef = db.ref(`messages/${channel}`).limitToLast(MAX_CHANNEL_MESSAGES);
      messagesRef.on("child_added", (snapshot) => {
        const msg = snapshot.val();
        if (msg && msg.text && msg.user) {
          const isOwn = auth.currentUser && msg.uid === auth.currentUser.uid;
          addMessage(msg, isOwn, snapshot.key);
        }
        scheduleChannelHistoryTrim(channel);
      });
      messagesRef.on("child_removed", (snapshot) => {
        const el = messagesDiv.querySelector(`[data-key="${snapshot.key}"]`);
        if (el) el.remove();
      });
      scheduleChannelHistoryTrim(channel);
    }

    let onlineUsersRef = null;
    let onlineUsersHandler = null;
    let adminStatusRef = null;
    let adminStatusHandler = null;
    function loadOnlineUsers() {
      if (onlineUsersRef && onlineUsersHandler) onlineUsersRef.off("value", onlineUsersHandler);
      if (adminStatusRef && adminStatusHandler) adminStatusRef.off("value", adminStatusHandler);
      adminStatusRef = db.ref("admins");
      adminStatusHandler = snapshot => {
        const admins = snapshot.val() || {};
        const allUids = new Set([...Object.keys(adminRoleCache), ...Object.keys(admins)]);
        allUids.forEach(uid => {
          const enabled = admins[uid] === true;
          if (adminRoleCache[uid] !== enabled) {
            adminRoleCache[uid] = enabled;
            refreshUsernameColorForUid(uid);
          }
        });
      };
      adminStatusRef.on("value", adminStatusHandler);
      onlineUsersRef = db.ref("users");
      onlineUsersHandler = async (snap) => {
        const users = snap.val() || {};
        usersCache = users;
        if (auth.currentUser) {
          applyUsernameColor(sidebarAccountName, auth.currentUser.uid, users[auth.currentUser.uid]);
          applyUsernameColor(userInfo, auth.currentUser.uid, users[auth.currentUser.uid]);
        }
        userList.innerHTML = "";
        const adminSnap = await db.ref("admins").once("value");
        const admins = adminSnap.val() || {};
        const [modSnap, badgeSnap] = await Promise.all([
          db.ref("moderators").once("value"),
          db.ref("userBadges").once("value")
        ]);
        const mods = modSnap.val() || {};
        const assignedBadges = badgeSnap.val() || {};
        Object.entries(users).forEach(([uid]) => {
          adminRoleCache[uid] = admins[uid] === true;
          const ogValue = assignedBadges[uid] && assignedBadges[uid].OG;
          usernameOGBadgeCache[uid] = ogValue === true || ogValue === "true" || ogValue === 1;
        });
        Object.keys(users).forEach(uid => refreshUsernameColorForUid(uid));
        Object.entries(users).forEach(([uid, u]) => {
          if (u.online && u.banned !== true) {
            const isAdmin = !!admins[uid];
            const isMod = !!mods[uid];
            const isJuniorModerator = !!(assignedBadges[uid] && assignedBadges[uid]["Junior Moderator"] === true);
            const item = document.createElement("div");
            item.className = "user-item" + (isAdmin ? " admin" : (isJuniorModerator ? " junior-moderator" : (isMod ? " mod" : "")));
            const dot = document.createElement("span");
            dot.textContent = "• ";
            const label = document.createElement("button");
            label.type = "button";
            label.className = "username-link user-name-link" + (isJuniorModerator && !isAdmin ? " junior-moderator" : "");
            label.textContent = displayNameFromUser(u, uid);
            applyUsernameColor(label, uid, u);
            label.addEventListener("click", () => openUserProfile(uid));
            if (u.username) item.title = "Ping with @" + u.username;
            item.append(dot, label);
            appendBadges(item, uid, isAdmin, isMod).catch(console.error);
            userList.appendChild(item);
          }
        });
      };
      onlineUsersRef.on("value", onlineUsersHandler);
    }

    let lastMessageAttemptAt = 0;
    messageForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!canSendMessages()) {
        syncMessageComposerState();
        return;
      }
      if (!auth.currentUser) return;
      const input = document.getElementById("message-input");
      const text = input.value.trim();
      if (!text) return;

      const attemptNow = Date.now();
      if (attemptNow - lastMessageAttemptAt < 1000) {
        return;
      }
      lastMessageAttemptAt = attemptNow;

      const muteSnap = await db.ref("users/" + auth.currentUser.uid + "/mutedUntil").once("value");
      const mutedUntil = muteSnap.val() || 0;
      if (Date.now() < mutedUntil) {
        const mins = Math.ceil((mutedUntil - Date.now()) / 60000);
        alert(`You are muted for about ${mins} more minute(s).`);
        return;
      }

      if (!profanityFilterLoaded || !SWEAR_FILTER_RULES.length) {
        alert("The profanity filter could not be loaded from Firebase config/filter, so your message was not sent. Check read permissions for config/filter and refresh the chat.");
        return;
      }

      const profanityHit = containsSwear(text);
      if (profanityHit) {
        const offenderUid = auth.currentUser.uid;
        if (currentUserIsAdmin) {
          alert("Message blocked by the profanity filter. Admin accounts cannot be muted or banned by the automatic filter.");
        } else if (profanityHit.severity >= 4) {
          try {
            await db.ref().update({
              ["users/" + offenderUid + "/banned"]: true,
              ["users/" + offenderUid + "/banReason"]: "Automatic ban: a message matched a high-severity chat filter.",
              ["users/" + offenderUid + "/bannedAt"]: Date.now(),
              ["users/" + offenderUid + "/bannedBy"]: "Chirp automatic filter",
              ["users/" + offenderUid + "/online"]: false,
              ["users/" + offenderUid + "/lastSeen"]: Date.now()
            });
            input.value = "";
          } catch (err) {
            console.error("Could not apply automatic profanity ban:", err);
            alert("Message blocked, but the automatic ban failed: " + (err.code || err.message || "unknown error"));
          }
        } else {
          try {
            await db.ref("users/" + offenderUid + "/mutedUntil").set(Date.now() + MUTE_DURATION);
            alert("Message blocked. You have been muted for 5 minutes for a severity " + profanityHit.severity + " filter match.");
          } catch (err) {
            console.error("Could not apply automatic profanity mute:", err);
            alert("Message blocked, but the automatic mute failed: " + (err.code || err.message || "unknown error"));
          }
        }
        input.value = "";
        return;
      }

      const user = auth.currentUser;
      const display = user.displayName || user.email.split("@")[0];
      const username = user.email.split("@")[0];
      const payload = {
        text,
        user: display,
        username,
        uid: user.uid,
        admin: currentUserIsAdmin,
        mod: currentUserIsModerator,
        mentions: findMentionTargets(text),
        timestamp: Date.now()
      };
      if (replyTarget) {
        payload.replyTo = {
          key: replyTarget.key,
          channel: replyTarget.channel,
          user: replyTarget.user,
          text: replyTarget.text
        };
      }
  
      const sendChannel = currentChannel;
      const optimisticKey = db.ref("messages/" + sendChannel).push().key;
      addMessage(payload, true, optimisticKey);
      input.value = "";
      setReplyTarget(null);

      addMessageWithHistoryLimit(sendChannel, payload, optimisticKey).then(async result => {
        if (sendChannel !== "leaks" && sendChannel !== "market" && sendChannel !== "moderation" && sendChannel !== "leaderboard" && sendChannel !== "clans") {
          try {
            await awardChatXP(user.uid, sendChannel, result.key);
          } catch (xpError) {
            console.warn("The message was sent, but level XP could not be recorded:", xpError);
          }
        }
        if (halloweenEventEnabled && sendChannel !== "leaks" && sendChannel !== "market" && containsHalloweenThemeWord(text)) {
          try {
            const claimsRef = db.ref("users/" + user.uid + "/halloweenCoinClaims");
            const claimRecord = {
              channel: sendChannel,
              messageId: result.key,
              awardedAt: Date.now()
            };
            let recorded = false;
            for (const slot of HALLOWEEN_COIN_SLOTS) {
              const slotRef = claimsRef.child(slot);
              const existingSlot = await slotRef.once("value");
              if (existingSlot.exists()) continue;
              const transaction = await slotRef.transaction(current => current === null ? claimRecord : undefined);
              if (transaction.committed) {
                recorded = true;
                break;
              }
            }
            if (!recorded) console.info("Halloween coin not added: all 10 coin slots are filled or the claim was rejected.");
            if (recorded && currentChannel === "market") await renderHalloweenMarketPanel();
          } catch (claimError) {
            console.warn("A qualifying Halloween message was sent, but the coin claim was not recorded:", claimError);
          }
        }
      }).catch((err) => {
        const optimisticRow = Array.from(messagesDiv.querySelectorAll(".message"))
          .find(el => el.dataset.key === optimisticKey);
        if (optimisticRow) optimisticRow.remove();
        if (currentChannel === sendChannel && !input.value.trim()) input.value = text;
        console.error("Message save failed:", err);
        alert("Failed to send message. " + (err.code === "PERMISSION_DENIED" ? "Firebase rules blocked the message." : (err.message || "Please try again.")));
      });
    });