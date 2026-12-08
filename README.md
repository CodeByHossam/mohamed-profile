# Mohamed Fathy - Profile Page

React + Vite + Tailwind CSS. You need Node.js (a current LTS version).

## Run this project

    npm install
    npm run dev

Open the address shown in the terminal. `npm run build` creates the publishable site in `dist/`.

## Starting from scratch instead

    npm create vite@latest mohamed-profile -- --template react
    cd mohamed-profile
    npm install
    npm install -D tailwindcss@3 postcss autoprefixer

Then copy in `src/`, `index.html`, `tailwind.config.js` and `postcss.config.js`, and run `npm run dev`.

## Update content

Edit `src/data/data.js`. Replace `src/assets/photo.jpeg` to change the photo.

## Certificate / accreditation PDFs

The hero has two download buttons that link to files in `public/docs/`:

- `public/docs/Mansoura_University_Commerce_Bachelor.pdf` - "Download University Certificate"
- `public/docs/UAE_Accreditation.pdf` - "Download UAE Accreditation"

Drop the actual PDF files into `public/docs/` using those exact filenames. Vite serves `public/` at the site root, so the buttons download from `/docs/<filename>.pdf`.

## Save as PDF

Click "Print / Save as PDF" (A4).

## Before publishing

A public site exposes the phone number, email and photo to anyone.
