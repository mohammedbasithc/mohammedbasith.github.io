# Mohammed Basith C. | Portfolio

A static portfolio site built with HTML5, CSS3 and vanilla JavaScript. No Node.js, npm or backend needed.

## Folder structure

```
Basith-Portfolio/
├── index.html
├── style.css
├── script.js
├── assets/
│   ├── profile.jpg              (your original photo, unedited)
│   ├── project-qnx-gateway.jpg  (photo of the patient-monitoring setup)
│   └── resume.pdf
└── README.md
```

## Run it in VS Code

1. Open VS Code and install the **Live Server** extension (Ritwick Dey).
2. Choose **File > Open Folder** and select `Basith-Portfolio`.
3. Right-click `index.html` and choose **Open with Live Server**.
4. The site opens at `http://127.0.0.1:5500`.

An internet connection is needed for Google Fonts and Font Awesome (loaded from CDNs). Without it the site still works with fallback fonts and no icons.

## Things to replace

- **GitHub and LinkedIn:** the links point to the generic home pages and show a "placeholder" notice when clicked. In `index.html`, search for `data-placeholder` and replace each `href` with your real URL, then delete the `data-placeholder` attribute.
- **Project GitHub buttons:** same as above, one per project card.
- **Project images:** projects 2 and 3 use icons. To use photos, add images to `assets/` and swap the `.art` div for an `<img>` like project 1.

## Contact form

The form validates input in the browser only and does not send anything. To receive messages, connect a service such as Formspree or EmailJS, or your own backend.

## Resume

The Download Resume button saves `assets/resume.pdf` as `Mohammed_Basith_C_Resume.pdf`. Replace that file whenever your resume changes.

## Deploying

Upload the whole folder to GitHub Pages, Netlify or Vercel. No build step is required.
