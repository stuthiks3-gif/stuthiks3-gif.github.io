# My Personal Corner of the Internet

A dark, lavender-and-silver personal identity website built with plain HTML, CSS and JavaScript. No frameworks, no build step.

```
your-website/
├── index.html           ← page skeleton (you rarely touch this)
├── style.css            ← colours, fonts, layout, animations
├── script.js            ← ★ YOUR CONTENT lives at the top of this file ★
├── supabase-setup.sql   ← one-time setup for the visitor counter
├── README.md            ← this guide
└── assets/
    └── photo.jpg        ← your photo (you add this)
```

## 1. Preview it on your computer

Double-click `index.html`. It opens in your browser. (Edit a file → save → refresh the browser.)

## 2. How to edit your information

Open **`script.js`**. Everything personal is in one big block at the top called `SITE`, split into clearly labelled sections:

| What you want to change | Where in `script.js` |
|---|---|
| Name, headline, intro, qualification | `profile` |
| **Age** | `profile.age` (or fill `birthDate: "2005-08-14"` and the age updates itself every year) |
| Hometown, personality, values, "What makes me different", "A Little More About Me" | `about` |
| Education timeline, college, **semester**, subjects, achievements | `education` |
| Currently Learning cards | `learning` |
| Skills | `skills` |
| Hobbies | `hobbies` |
| Goals, "who I want to become", definition of success | `goals` |
| Personal timeline | `journey` |
| Email and social links | `contact` |
| Closing message | `footer` |

**Golden rules:** keep the `"quotes"` and the commas `,` at the end of each line.

### Add, remove or edit things
- **Add a skill:** inside a category's `items: [ ... ]`, copy a line like `{ name: "C", level: 75, note: "Strong fundamentals" },`, paste it below, and change the words. `level` is 0 to 100.
- **Add a whole skill category:** copy one full `{ category: ..., items: [...] },` block.
- **Remove anything:** delete its whole `{ ... },` block.
- **Add a hobby:** copy a line in `hobbies`. `icon` is any emoji. `image` is optional (for example `"assets/music.jpg"`).
- **Add a journey entry:** add `{ date: "2027", title: "...", text: "...", tag: "Achievement" },` in `journey`.
- **Update your semester:** change `education.current.semester` to `"6th Semester"` and update the `subjects` list.
- **Hide a social link:** set its `url` to `""`.

### Replace your photo
1. Put your picture in the `assets` folder and name it `photo.jpg`. (A portrait photo about 800×1000 px works best.)
2. Using a different name? Change `profile.photo` to match, e.g. `"assets/me.png"`.
3. If no photo is found, a monogram of your initials is shown instead.

### Change colours
Open `style.css`. The first two blocks (`:root` for dark mode and `[data-theme="light"]`) hold every colour.

## 3. Visitor counter

The visitor counter has been removed from this version of the site, so there is nothing to set up.

## 4. Put it online with GitHub Pages (free)

1. Create a free account at <https://github.com>.
2. Click **New repository**. Name it `yourusername.github.io` for the address `https://yourusername.github.io`, or any other name (the address will then be `https://yourusername.github.io/that-name`). Make it **Public**.
3. Click **uploading an existing file**, then drag in `index.html`, `style.css`, `script.js` and the `assets` folder (with your photo). Click **Commit changes**.
4. Go to **Settings → Pages**. Under **Build and deployment**, set **Source: Deploy from a branch**, **Branch: main**, folder **/ (root)**, then **Save**.
5. Wait a minute or two, then open your link. That's your website, ready to share.

To update later: edit `script.js` on your computer, then on GitHub use **Add file → Upload files** to replace it (or click the file → ✏️ pencil icon to edit in the browser).

*Alternatives:* Netlify Drop (<https://app.netlify.com/drop>) lets you drag the whole folder in and get a link in seconds.

## 5. Troubleshooting

- **Page looks empty or broken after an edit:** you probably removed a comma or quote in `script.js`. Press `F12` in your browser, open **Console**, and it will point to the line.
- **Photo doesn't show:** check the file name and that it's inside `assets`. Names are case-sensitive online (`Photo.JPG` ≠ `photo.jpg`).
- **Counter shows an error:** re-check the URL and key, and that you ran the SQL file.
- **Changes not showing online:** hard-refresh (`Ctrl+Shift+R`) and wait a minute for GitHub Pages to update.

## Using XAMPP (local preview)
1. Copy the whole website folder into `C:\xampp\htdocs\` (e.g. `C:\xampp\htdocs\mysite`).
2. Open the XAMPP Control Panel and start **Apache** (MySQL and PHP are not needed).
3. Visit `http://localhost/mysite/` in your browser.

XAMPP only runs on your own computer, so nobody else can open that link. To share the site, deploy it with GitHub Pages (section 4) or Netlify Drop. The visitor counter doesn't need XAMPP's MySQL; it uses Supabase and works both locally and online.
