# Shashank Shekhar · Portfolio

Personal portfolio built with React (Create React App), Framer Motion and react-icons.
Deployed on Vercel. **Every push to `main` deploys automatically.**

## Updating content (no code needed)

All content lives in `src/Data/`. Edit the file, commit, push.

| What you want to change | File |
| --- | --- |
| Name, headline, about-me text, stats, email, social links | `src/Data/profile.js` |
| Jobs / internships | `src/Data/experienceData.js` |
| Education | `src/Data/educationData.js` |
| Skills | `src/Data/skillsData.js` |
| Projects | `src/Data/projectsData.js` |
| LeetCode / Codeforces / CodeChef stats | `src/Data/codingProfilesData.js` |
| Achievements | `src/Data/achievementsData.js` |
| Services | `src/Data/serviceData.js` |
| **Resume PDF** | replace `public/resume.pdf` (keep the same file name) |
| Profile photo | replace `src/assets/profile.webp` |

Tips:
- In `profile.js` and `experienceData.js`, wrap text in `**double stars**` to make it **bold**.
- New project images go in `src/assets/projects/`. Keep them under ~1000px wide (WebP or JPG) so the site stays fast.
- Set `current: true` on your current job, and `featured: true` on the projects you want shown first.

## Editing from the browser

On GitHub, open any file in `src/Data/`, click the ✏️ pencil, edit, then **Commit changes** to `main`.
Vercel rebuilds and the live site updates in about a minute.

## Running locally

```bash
npm install
npm start            # dev server at http://localhost:3000
npm run build        # production build (what Vercel runs)
```

> Vercel builds with `CI=true`, which turns ESLint **warnings into errors**. If a deploy fails,
> run `npm run build` locally and fix any warnings it prints.
