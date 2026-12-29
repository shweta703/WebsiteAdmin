# Maithree homepage

A light, mobile-first homepage for Maithree. Text, colours, and animation timing each live in one file.

## Run it

You need Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000

```bash
npm run build
npm run preview
```

`npm run build` writes a static site to the `out` folder. `npm run preview` serves that folder locally. There is no Node server to run on the host.

## Hostinger

The upload file is `maithree-hostinger.zip` in this project folder. Rebuild it any time with `npm run package:hostinger`.

1. In Hostinger, open **Files → File Manager → public_html**.
2. Upload `maithree-hostinger.zip` and extract it there.
3. `index.html` and `.htaccess` must sit directly inside `public_html`. If extract creates an extra folder, move those files up one level.
4. Replace Hostinger’s default `index.html` when asked.
5. Open the domain. These addresses should load: `/`, `/about/`, `/program/`, `/live-impact/`, `/gallery/`, `/our-team/`, `/aakruti/`, `/our-donor/`, `/donation/`, `/contact/`.

The site is built for the domain root. `.htaccess` sends `/gallery-2` to `/gallery/` and shows the site’s own 404 page.

Copy `.env.example` to `.env.local` before building when the public domain is not `https://maithree.org`. The only setting is `NEXT_PUBLIC_SITE_URL`, used for canonical links, Open Graph, the sitemap, and `robots.txt`. The site builds with that variable unset.

## Admin panel

Open `/admin/` on the live site (for example `https://maithree.org/admin/`) and log in. Every page has its own entry in the sidebar. Open a section, change text, numbers, links or photos, then press **Save & publish**. Changes are live as soon as they are saved, with no rebuild or upload.

- Put `**double stars**` around words to make them bold.
- Lists (team members, gallery photos, centres, partner logos, menu items) can be reordered, duplicated, added to and removed.
- **Upload new image** stores the file in `public_html/uploads/`. JPG, PNG, WebP, GIF, AVIF and PDF files up to 10 MB are accepted.
- **History** keeps the last 30 saved versions. Any of them can be restored, or the whole site reset to its original content.
- **Restore original** on a section puts that section back to the content built into the site.

### How it works

The admin panel needs PHP, which Hostinger provides. The PHP files are in `public/api/` and are uploaded with the rest of the site. Saved content is written to `public_html/data/content.json` and the site loads it in the browser. Only sections that were changed are saved, so sections nobody has edited still follow the files in `content/`.

Three folders on the server are created by the admin panel and are not in the zip, so uploading a new build never overwrites them:

- `data/`: the saved content
- `uploads/`: uploaded images and PDFs
- `api/private/`: password, login lockouts and history (blocked from the web)

It cannot log in under `npm run dev`, because that has no PHP. To try it locally, install PHP, run `npm run build`, then `php -S 127.0.0.1:8080 -t out` and open http://127.0.0.1:8080/admin/.

Page titles and descriptions for search engines are still set in `app/*/page.tsx`.

### Username and password

The username is `admin`. The starting password was handed over separately. After the first login, the panel asks for a new password; once changed, it is stored as a hash in `api/private/admin.json`.

If the password is lost, delete `public_html/api/private/admin.json` in Hostinger's File Manager. The starting password then works again. To set a different starting password, run this and paste the output into `initial_password_hash` in `public/api/_config.php`:

```bash
node -e "const c=require('crypto'),p=process.argv[1],s=c.randomBytes(16).toString('hex'),i=200000;console.log('pbkdf2_sha256$'+i+'$'+s+'$'+c.pbkdf2Sync(p,s,i,32,'sha256').toString('hex'))" "your-new-password"
```

After five wrong passwords from the same address, login is locked for 15 minutes.

## Live Impact photos

Staff and volunteers log in at `/user/` (for example `https://maithree.org/user/`). They press **Open camera** and take a live photograph. Gallery photos cannot be sent. The date, time and location are saved with the photograph. It stays private until an admin opens **Live Impact photos** in `/admin/`, edits the caption if needed, and approves it. After the photograph is sent, the page says **Photos sent for approval**. Approved photos appear on `/live-impact/`, which is linked from the website header. The browser must be allowed to use the camera and location.

The starting contributor login is username `user`. The starting password was handed over separately. After the first login, the contributor is asked to choose a new password. The admin can add more contributor logins, reset a password, or remove a login from **Contributor logins** in the admin panel.

If the starting contributor password is lost and no other contributor exists, delete `public_html/api/private/users.json` in Hostinger File Manager. The starting login then works again.

## Edit the words

Most changes can be made in the admin panel. To change the built-in content, edit the files in `content/`. All homepage text is in `content/home.ts`. Change a sentence there and the page updates. Keep the meaning and the numbers as they are.

## Swap the pictures

Replace these files and keep the same names:

- `public/images/logo.png` — blue Maithree logo, shown on white
- `public/images/classroom.jpg` — classroom photo

The alt text for each picture is next to its path in `content/home.ts`. Update the alt text if you change the photo. Width and height in that file should match the new file so the layout does not jump.

## Change the colours

Edit `tailwind.config.ts`. The page uses names such as `teal`, `deep`, `sunshine`, `cream`, and `mint`.

`coral-ink`, `sky-ink`, `leaf-ink`, and `gold-ink` are the same hues, made darker so icons stay easy to see on light backgrounds. `sky-deep` is used only on the scrolling bar so the white text stays readable.

Donate buttons use `sunshine` with `deep` text. Leave that pairing as it is.

## Change the animation speed

Edit `lib/motion.ts`.

- `duration` — fade and slide time (0.5 to 0.8 seconds)
- `stagger` — pause between cards
- `counterDuration` — how long the impact numbers take to count up
- `marqueeSpeed` — pixels per second on the top bar. A lower number is slower.

People who turn on reduced motion in their device see the page with no movement, and the top bar stays still.
