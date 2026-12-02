# QuizBro

A responsive static quiz website, ready to deploy on Vercel with no build step. Each of the 20 quizzes has its own page and contains 20 questions.

## Ad placements

Adsterra banner placements use the publisher zones configured in `adsterra.js`. The Social Bar/interstitial script has been removed to prevent unexpected overlays or navigation:

- 300×250: above each question and alternating in blog articles.
- 468×60 or 320×50: above each Next button and alternating in blog articles.
- 728×90: library and blog header.
- 160×300 and 160×600: desktop quiz side rails.

Question placements are recreated for each new question. Ad delivery depends on Adsterra and browser settings.

## Blog

The blog section contains 15 original articles, each published as its own page. Each article page has a responsive leaderboard plus 12 in-article ad placements. Article content lives in `blog-data.js`; page rendering and ad placements are in `blog.js`.

## Analytics

Google Tag Manager container `GTM-5ZM4VL6B` is loaded on the library, quiz, and legal pages through `analytics.js`. Configure and publish a Google Analytics tag in that container with the correct measurement ID to receive Analytics data.

## Content and contact

Quiz content is in `quizzes.js`; shared behavior is in `app.js`. Individual pages are in `quizzes/`. Images load from Unsplash. Contact: `thevasudevcontact@gmail.com`.

Privacy, Terms, Cookies, and Disclaimer pages are linked in the site footer.
