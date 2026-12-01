# QuizBro

A responsive, static quiz website. The site has no build step and is ready to deploy as a static project on Vercel.

## Adsterra setup

The interface reserves one banner placement in the quiz library and two placements inside each quiz question. Adsterra provides unique embed code for each ad zone. Paste the zone's publisher embed code into the matching `.ad-slot` placement in `index.html` or `app.js`:

- `library-banner` — library banner
- `question-top` — above each question
- `next-question` — immediately above the next-question control

The site currently shows an ad placeholder in each position because publisher zone code is account-specific. Use Adsterra's responsive banner format and check their current placement and consent requirements before publishing ads.

## Content

The 20 quiz sets and their 20 questions each are in `quizzes.js`. Questions, score and explanations run in the browser. Images are loaded from Unsplash image URLs.

## Contact and policies

The contact email is `thevasudevcontact@gmail.com`. Privacy, Terms, Cookies and Disclaimer pages are linked in the footer.
