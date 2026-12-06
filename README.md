# Hello World-Journey

A blog about my journey as a Computer Science student, from first year to my OJT. I built it for SE101 (Software Engineering 1) using plain HTML, CSS and JavaScript, with no frameworks, templates or website builders.

**Live site:** https://hello-world-journey.vercel.app
## What's in it

- One post for each year level (1st to 4th year)
- Three OJT posts about my 500 hours at Helpline Management Corp.
- A final reflection
- An About page and a Contact page
- A navigation menu that works on desktop and on phones

## Extra features

- **Interactive timeline.** Click a stage to see its summary and a link to the post.
- **Bar chart.** Switch between difficulty and confidence, and the bars animate. It is linked to the timeline.
- **Code symbol background** on the home page. The symbols move away from the cursor.
- **Reading progress bar** at the top of every page.
- **Scroll-triggered code error** in the 1st-year post.
- **Light and dark theme toggle.** The site also follows the visitor's system theme.
- **Contact form** that checks the fields and then opens the visitor's email app with the message filled in. There is no server, so the message is sent from the visitor's own email.

## Built with

- HTML, CSS and JavaScript
- Google Fonts (IBM Plex Sans and JetBrains Mono)
- Git and GitHub for version control
- Vercel for hosting

## Folder structure

```
journey-blog/
├── index.html          Home page with the timeline and chart
├── 1st-year.html       Year posts
├── 2nd-year.html
├── 3rd-year.html
├── 4th-year.html
├── ojt-1.html          OJT posts
├── ojt-2.html
├── ojt-3.html
├── reflection.html     Final reflection
├── about.html
├── contact.html
├── style.css           All the styling, including the responsive rules
├── app.js              Theme toggle, progress bar, timeline and chart
├── data.js             The content behind the timeline and chart
├── fx.js               The code symbol background on the home page
├── contact.js          Contact form checks and the copy button
└── images/
    └── me.jpg          Profile photo
```

## Running it on my computer

There is nothing to install or build. Download or clone the repo and open `index.html` in a browser. Opening it with the Live Server extension in VS Code also works.

## Deployment

The site is hosted on Vercel and connected to this repo. Every push to the `main` branch redeploys it automatically.

## Editing the infographics

The timeline and the chart read everything from `data.js`. To change a summary, a title or a rating, edit that file and the charts update.

## Author

Manuel Clapis, BS Computer Science, AISAT College Dasmariñas.
SE101 Final Project, December 2026.