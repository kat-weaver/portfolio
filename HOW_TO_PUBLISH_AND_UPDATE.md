# Katherine Weaver — Portfolio Publishing & Updating Guide

This guide is for **non-coders**. You don't need any coding software or terminal tools installed on your computer.

---

## 1. How to View Your Site Locally
1. In Finder on your Mac, go to **`portfolio`** on your Desktop.
2. Double-click **`index.html`** to open it immediately in Safari or Chrome.

---

## 2. How to Publish to GitHub Pages (Free)
1. Go to [github.com](https://github.com/) and sign in.
2. Click **"+"** (top-right) → **"New repository"**.
3. Name it `portfolio` (or `katherineweaver`) and leave it **Public**. Do NOT check "Add a README file" (we already provide one).
4. On the next screen, click **"uploading an existing file"** (or click **Add file** → **Upload files**).
5. **CRITICAL STEP**: Open your Desktop **`portfolio`** folder in Finder. Select all items *inside* the folder (`index.html`, `reporting.html`, `resume.html`, `contact.html`, `css`, `js`, `assets`, etc.) and drag them into the upload box.
   > **Do NOT drag the parent `portfolio` folder itself.** `index.html` must be in the main root of the repository, not inside a subfolder.
6. Click **"Commit changes"** (green button at bottom).
7. **Add the `.nojekyll` file** (tells GitHub to serve your CSS and scripts cleanly without Jekyll interference):
   - On your repository main page, click **Add file** → **Create new file**.
   - Type `.nojekyll` in the filename box.
   - Leave the file contents blank.
   - Click **Commit changes**.
8. Go to **Settings** (tab at the top) → **Pages** (sidebar on left).
   - Under **Build and deployment** > **Branch**, select **`main`** and leave folder as **`/ (root)`**.
   - Click **Save**.
9. Wait 1–2 minutes. Your site is live at:
   `https://YOUR-USERNAME.github.io/portfolio/`  *(Make sure to include the trailing slash `/`)*

---

## 3. Troubleshooting: If Your GitHub Page Shows Unstyled HTML
If your live site displays as plain text or unstyled HTML:
1. **Check Repository Root Structure**:
   - Go to your GitHub repository homepage (`github.com/YOUR-USERNAME/portfolio`).
   - You should see `index.html`, `reporting.html`, the `css` folder, the `js` folder, and the `assets` folder directly on this page.
   - If instead you see a single folder named `portfolio/`, GitHub placed everything inside a subfolder! Move them to the root or re-upload by selecting the files inside `portfolio`.
2. **Confirm `css/style.css` is present**:
   - In GitHub, click into the `css` folder and make sure `style.css` is inside.
3. **Make sure `.nojekyll` exists**:
   - Check if `.nojekyll` is listed in your repo root. If not, click **Add file** → **Create new file** → name it `.nojekyll` → commit.
4. **Check the URL trailing slash**:
   - Always open `https://YOUR-USERNAME.github.io/portfolio/` with the slash `/` at the end. Without the slash, some browsers cannot find `css/style.css`.
5. **Hard-refresh your browser**:
   - Hold `Cmd + Shift + R` (on Mac) or `Ctrl + F5` (on Windows) to bypass cached 404s.

---

## 4. One-Click Alternative: Publish to Vercel (Recommended if GitHub Pages gives you trouble)
Vercel is free, automatic, and works instantly without Jekyll or trailing slash quirks:
1. Go to [vercel.com](https://vercel.com/) and click **Sign Up** → **Continue with GitHub**.
2. Click **"Add New Project"**.
3. Choose your `portfolio` repository from the list and click **Deploy**.
4. In under 20 seconds, Vercel gives you an immediate live HTTPS address (e.g., `https://portfolio-katherine.vercel.app`) where styles and fonts always work out of the box!

---

## 5. How to Add a New Clip
Every clip requires: **Article Title**, **Publication**, **Date**, **Direct Story Link**, and one or more **Tags** from the approved list:
- `environment`
- `health`
- `science`
- `politics`
- `investigation`
- `data`
- `features`

### Method A: Use the Built-in Clip Helper (Easiest)
1. Open `add-clip.html` in your browser.
2. Enter the title, publication, date, direct story link, and check your tags.
3. Click **"📋 Copy Code to Clipboard"**.
4. Open `js/articles.js` (on GitHub or in a text editor), paste it at the top of the `const ARTICLES = [` list, and save.

### Method B: Paste Directly into `js/articles.js`
Open `js/articles.js` and paste this block at the top:
```javascript
  {
    title: "Your Article Title Here",
    publication: "The Chicago Tribune", // or "Pittsburgh’s Public Source", etc.
    date: "Month Day, Year",
    url: "https://direct-link-to-story.com",
    tags: ["investigation", "environment"]
  },
```

---

## 6. How to Update Your Homepage Photo
Replace **`assets/images/katherine.jpg`** with your new photo file.

---

## 7. How to Update Your Resume PDF
Whenever you update your resume, save the new PDF into **`assets/docs/`** with the filename **`Katherine_Weaver_Resume.pdf`**.
