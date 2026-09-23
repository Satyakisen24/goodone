# Psychic Charmaine - The Good One (Website Export & Hosting Migration)

This package contains the complete, standalone, portable website files for **`www.charmainethegoodone.com`**, fully decoupled from Wix and ready to be hosted on any web server or hosting provider.

---

## 📁 Directory Structure

```text
e:\susan\goodone\
├── index.html                   # Home page (Packages, books showcase, preview PDFs, contact)
├── books.html                   # Celebrity Booklets (All 18 booklets with local PDF downloads)
├── spell-removal.html           # Spell Removal & House Clearings service page
├── about.html                   # My Vision, teachings, crystal healing, and contact
├── css/
│   └── style.css                # Standalone responsive stylesheet
├── js/
│   └── main.js                  # Mobile menu navigation & inquiry form handlers
├── images/                      # All downloaded site photos, book covers, and icons (46 files)
├── pdfs/                        # All downloaded PDF booklets & prayer guides (26 files)
├── raw_wix_backup/              # Original raw HTML files from Wix (for backup/archive)
└── asset_map.json               # Mapping of original URLs to local files
```

---

## 🚀 How to Upload to Your New Server

### Option 1: Shared Hosting with cPanel (Hostinger, Namecheap, GoDaddy, Bluehost)

1. Log into your hosting account dashboard.
2. Open **File Manager** (or connect via FTP using FileZilla / Cyberduck).
3. Navigate to the root directory for your domain (typically `public_html/` or `www/`).
4. Upload all the contents of this folder (`index.html`, `books.html`, `spell-removal.html`, `about.html`, `css/`, `js/`, `images/`, `pdfs/`).
   *(Tip: You can ZIP the files, upload the ZIP to `public_html`, and click "Extract" inside cPanel).*
5. Ensure `index.html` is located directly in `public_html/index.html`.

### Option 2: Modern Static Hosting (Free - Cloudflare Pages / Netlify / Vercel)

1. Create a free account on [Cloudflare Pages](https://pages.cloudflare.com/) or [Netlify](https://www.netlify.com/).
2. Drag and drop the `goodone` folder into the Netlify / Cloudflare Pages dashboard.
3. Your site will go live immediately on a free CDN with automatic free SSL and global caching.

---

## 🌐 Updating Domain DNS (Connecting `www.charmainethegoodone.com`)

Once your files are uploaded to the new hosting provider:

1. Obtain your new server's **IP Address** (e.g. `123.45.67.89`) or **CNAME target** from your hosting dashboard.
2. Go to where your domain name is managed:
   - **If the domain was registered on Wix:**
     - Log in to Wix -> **Settings** -> **Domains**.
     - Click the 3 dots next to your domain -> **Manage DNS Records**.
     - Edit the **A (Host)** record for `@` to point to your new hosting server IP.
     - Edit the **CNAME (Aliases)** record for `www` to point to `@` or your host's CNAME.
     - *(Alternatively, you can transfer the domain away from Wix to Namecheap or Cloudflare Registrar).*
   - **If the domain is on GoDaddy / Namecheap:**
     - Update the **A Record** (`@`) and **CNAME** (`www`) directly in their DNS Management panel.
3. Allow 1–24 hours for DNS propagation worldwide.

---

## 🔒 Free SSL Certificate (HTTPS)

In your new hosting control panel (cPanel, Hostinger, Cloudflare):
1. Navigate to **SSL / TLS** or **Security**.
2. Select **Let's Encrypt / Free SSL** and click **Install / Issue Certificate**.
3. Enable **Force HTTPS Redirect** to ensure visitors always access the secure site.

---

## 💻 Local Testing

To test this website locally on your computer before uploading:
1. Open PowerShell or Command Prompt in `e:\susan\goodone`.
2. Run:
   ```powershell
   python -m http.server 8080
   ```
3. Open your web browser to:
   ```text
   http://localhost:8080
   ```
