# Personal Portfolio Website — Aathilakshmi P

A unified, responsive personal portfolio built with **semantic HTML5**, **CSS3** (Grid & Flexbox), and **vanilla JavaScript** representing both **Software Development** and **Hardware, Embedded Systems & IoT Engineering**.

## Folder Structure

```text
aathilakshmi-personal-portfolio/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── images/
    │   ├── profile.png
    │   ├── software-projects/
    │   │   ├── motor-fault-diagnosis.png
    │   │   └── salon-recommendation-engine.png
    │   └── hardware-projects/
    │       ├── rfid-smart-door-lock.jpg
    │       ├── rfid-lcd-title.jpg
    │       ├── rfid-lcd-scan.jpg
    │       ├── rfid-lcd-unauthorized.jpg
    │       ├── rfid-python-code.jpg
    │       ├── eco-track-co2.jpg
    │       └── eco-track-blynk-dashboard.jpg
    └── resumes/
        ├── software-resume.pdf
        └── hardware-resume.pdf
```

## Adding Your Uploaded Assets

To keep all personal media authentic, no placeholder stock photos or synthetic PDFs are generated. Place your real files into these exact paths:

1. **Profile Photograph**: `assets/images/profile.png`
2. **Project Images**:
   - `assets/images/software-projects/motor-fault-diagnosis.png`
   - `assets/images/software-projects/salon-recommendation-engine.png`
   - `assets/images/hardware-projects/rfid-smart-door-lock.jpg` (plus 4 RFID gallery photos)
   - `assets/images/hardware-projects/eco-track-co2.jpg` (plus Blynk dashboard photo)
   *(Until images are added, clean technical SVG fallbacks are shown automatically.)*
3. **Resumes (PDF)**:
   - `assets/resumes/software-resume.pdf`
   - `assets/resumes/hardware-resume.pdf`

## Adding GitHub Repository Links Later

Open `script.js` and update the `githubUrl` field inside `PROJECT_DETAILS` for any project:

```js
"project-1": {
  ...
  githubUrl: "https://github.com/your-username/your-repo"
}
```

## Contact Form Behavior

Because this is a pure static HTML/CSS/JS assignment without a backend server, the contact form validates all fields client-side (`Name`, `Email`, `Subject`, `Message`) and opens a pre-filled `mailto:aathilakshmi568@gmail.com` draft in the visitor's default email client.

To connect a hosted form endpoint later (for example Formspree or Web3Forms), replace the `mailto:` submit handler in `script.js` with a `fetch()` `POST` request to your form service endpoint.

## Running Locally

1. Open `index.html` directly in your browser, **or**
2. Serve locally with Python:
   ```bash
   cd aathilakshmi-personal-portfolio
   python -m http.server 8080
   ```
   Then visit `http://localhost:8080`.
