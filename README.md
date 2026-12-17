# MotionCare Physiotherapy Website
Three-page responsive website (Home, About, Contact) built with React, React Router, Vite and CSS.

## Run in VS Code
1. Install Node.js (LTS) from https://nodejs.org
2. Unzip, then open the `physio-website` folder in VS Code.
3. Open the terminal (Ctrl + `) and run:

       npm install
       npm run dev

## Folder structure
- src/components : reusable parts (Navbar, Footer, Cards, Section, ContactForm)
- src/pages : Home, About, Contact
- src/data/content.js : all website text
- src/styles.css : all styling
- public/images : illustrations

## Upload to GitHub
Create an empty repository on github.com, then run:

    git init
    git add .
    git commit -m "Physiotherapy website"
    git branch -M main
    git remote add origin YOUR_REPO_URL
    git push -u origin main

## Deploy on Vercel
Sign in to vercel.com with GitHub, choose Add New > Project, import the repository and press Deploy.

## Note
The clinic name, doctors, reviews and contact details are sample content.
The contact form validates input but does not send it (frontend only).
