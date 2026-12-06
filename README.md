# Shafin Afra: Data Analyst Portfolio

A fast, static portfolio site built with HTML, CSS and vanilla JavaScript. No build step, no paid services.

## Folder structure

```
shafin-afra-portfolio/
├── index.html                  Page content and SEO metadata
├── css/
│   └── style.css               All styling (colors and fonts are at the top)
├── js/
│   └── script.js               Links config, menu, project filter, contact form
├── assets/
│   ├── resume/
│   │   └── Shafin-Afra-Resume.pdf   PLACEHOLDER, replace with your resume
│   └── images/                 Put project screenshots here
└── README.md
```

## 1. Run it locally (Windows)

Pick one:

**Option A: just double-click.** Open `index.html` in Google Chrome. Everything works this way.

**Option B: VS Code Live Server (auto-refreshes while you edit).**
1. Install VS Code and the "Live Server" extension.
2. Open the `shafin-afra-portfolio` folder in VS Code.
3. Right-click `index.html` and choose **Open with Live Server**.

**Option C: Python.** If Python is installed, open a terminal in the folder and run:
```
python -m http.server 8000
```
Then visit http://localhost:8000.

## 2. Upload to GitHub

1. Install Git for Windows from https://git-scm.com if you haven't.
2. On GitHub, create a new **public** repository. For the simplest address, name it exactly
   `shafinafra.github.io` (your username followed by `.github.io`). Do not add a README there.
3. In a terminal inside your project folder, run:

```
git init
git add .
git commit -m "Add portfolio website"
git branch -M main
git remote add origin https://github.com/shafinafra/shafinafra.github.io.git
git push -u origin main
```

No Git? On the repository page choose **Add file > Upload files**, drag in everything inside the project
folder (keep the `css`, `js` and `assets` folders), and commit.

## 3. Deploy free with GitHub Pages

1. In the repository, open **Settings > Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Choose branch **main** and folder **/ (root)**, then **Save**.
4. Wait one to two minutes. Your site will be live at `https://shafinafra.github.io/`.

If you used a different repository name (for example `portfolio`), the address becomes
`https://shafinafra.github.io/portfolio/`. In that case, update the `canonical` and `og:url`
lines in the `<head>` of `index.html` to match.

Every time you push a change to `main`, the site updates automatically.

## 4. Update your content

### Links and email (one place)
Open `js/script.js` and edit the `CONFIG` block at the top:
- `email`: your professional email (the contact form will not send until you change this)
- `fiverr`: your Fiverr profile URL (replace `your-username`)
- `github`, `linkedin`: already set

Every Fiverr, GitHub, LinkedIn and email link on the page updates from there.

### Resume
Replace `assets/resume/Shafin-Afra-Resume.pdf` with your real resume. Keep the same file name, or update the
`href` on the Download Resume button in `index.html`.

### Projects
Each project is one `<article class="card project">` block in the Projects section of `index.html`.
- **Repository link:** each card's "View on GitHub" button currently points to your GitHub profile.
  Replace its `href` with the project's repository URL.
- **Results:** replace the muted "will be added" line only with numbers and findings you have verified.
- **Status badge:** change "In progress" to "Completed" (or similar) when a project is done.
- **Screenshots:** save an image in `assets/images/` and replace the `<div class="thumb">` block with
  `<div class="thumb"><img src="assets/images/your-shot.png" alt="Describe the dashboard" loading="lazy"></div>`.
- **Live demo:** a commented-out demo button is included in Project 4. Uncomment it once you have a link.
- **Filters:** a card shows under a filter when its `data-tags` contains that filter's `data-filter` value
  (`python`, `excel`, `powerbi`, `ml`, `security`). To add a new filter, add a button in `.filters` and use the
  same word in the cards' `data-tags`.
- **New project:** copy a whole `<article>` block and edit it.

### Skills and levels
In the Skills section, each meter has `data-level="1"`, `"2"` or `"3"` (Learning, Beginner, Intermediate).
Change the number and the word next to it together.

### Education and certifications
Replace the text in square brackets, or delete a card you don't need. Only list certifications you have earned.

### Colors and fonts
Edit the variables under `:root` at the top of `css/style.css`.

### Contact form
By default, **Send message** opens the visitor's email app with the message filled in and addressed to you.
This needs no account and no server. If you prefer messages to arrive without opening an email app, create a free
Formspree form (https://formspree.io) and paste its URL into `CONFIG.formEndpoint` in `js/script.js`.

## Checklist before sharing

- [ ] Real email set in `js/script.js`
- [ ] Real Fiverr URL set in `js/script.js`
- [ ] Real resume PDF in `assets/resume/`
- [ ] Project repository links updated
- [ ] Education details filled in and unused certification cards removed
- [ ] Canonical and `og:url` match your live address
