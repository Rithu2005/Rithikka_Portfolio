# Notes for Rithikka — What's Real vs. What Needs Your Input

This portfolio was upgraded honestly: nothing below was fabricated. Here's exactly
what's live, what's a placeholder, and what you need to fill in.

## ✅ Confirmed real and already wired in
- GitHub: https://github.com/Rithu2005
- LinkedIn: https://www.linkedin.com/in/rithikka-a-5b2a7b296
- LeetCode: https://leetcode.com/u/Rithikka_05/ (found on your GitHub bio)
- HackerRank: https://www.hackerrank.com/profile/rithikkaajitkum1 (found on your GitHub bio)
- Software & Cloud resume (Google Drive link you gave me)
- Data Analyst resume (Google Drive link you gave me)
- 5 real public repos on your GitHub, shown in the "Verified Repositories" grid
  under the Activity section: `Employee_Mangement_Console`, `streamlit_project`,
  `python`, `youtube_analysis`, `Machine-learning-`

## ⚠️ Needs your input — nothing was invented in these spots

1. **Profile photo isn't embedded.** I can't download binary files from Google
   Drive in this environment. See `public/images/profile/README.txt` — drop
   your photo in as `rithikka.jpg` and the site picks it up automatically.
   Until then, it shows a clean "RA" monogram (not a broken image).

2. **Email address.** None was provided anywhere in your brief or files, so no
   email buttons are invented — they're just hidden site-wide. Add a real
   address to `links.email` in `src/data/profile.js` to make them appear.

3. **The 6 featured case-study projects have no linked GitHub repo:**
   EventFlow, SyncSpace AI, PulseStream, FoodRescue, AutoHeal Cloud, VitalSense AI.
   I searched your GitHub account specifically for each of these names and none
   exist as public repos there. Their descriptions/tech stacks are exactly what
   you provided — I did not change them — but their "Code" button is hidden
   (shows "Repo pending" instead) until you either:
   - make the real repos public and give me the URLs, or
   - confirm these were built under a different GitHub account/org.
   Edit `github: null` → `github: 'https://github.com/...'` for each project in
   `src/data/projects.js` once you have the real link.

4. **Certifications** use the list you gave manually (LinkedIn blocks automated
   scraping, so I couldn't cross-check it there). In `src/data/certifications.js`:
   - Replace `PLACEHOLDER_YEAR` / `PLACEHOLDER_ISSUER` with real values.
   - Add `credentialUrl` for any cert with a real verification link — the
     "View Credential" button only appears when this is set.

5. **Experience dates** (`src/data/profile.js` → `experience`) still say
   `PLACEHOLDER_DATES` for both the CodeAlpha and Career Ladder internships —
   add the real months/years.

6. **Education CGPA** is `null` in `src/data/profile.js` — add it if you want
   it shown (it's hidden automatically while null).

## Project cover images
Since no real screenshots were available, each featured project got a custom
SVG "architecture illustration" (in `public/images/projects/`) rather than a
generic stock photo — each one visually reflects that project's actual stack
(Kafka, microservices, IoT sensors, etc.). Swap in a real screenshot anytime by
replacing the file at the same path.
