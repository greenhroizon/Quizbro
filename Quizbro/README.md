# QuizBro

A responsive static quiz website, ready to deploy on Vercel with no build step. Each of the 20 quizzes has its own page and contains 20 questions.

## Ad placements

The supplied Adsterra zones are wired into the site:

- Social bar: site-wide.
- 728×90: quiz library and each quiz page.
- 300×250: above each question.
- 468×60 on wider screens or 320×50 on mobile: above each Next button.
- 160×300 and 160×600: desktop quiz page side rails.

Question placements are cleared and recreated for every new question, requesting a fresh ad impression from the zone. Ad delivery and impression reporting depend on the ad provider and browser settings.

## Analytics

Google Tag Manager container `GTM-5ZM4VL6B` is loaded on the library, quiz, and legal pages through `analytics.js`. Configure and publish a Google Analytics tag in that container with the correct measurement ID to receive Analytics data.

## Content and contact

Quiz content is in `quizzes.js`; shared behavior is in `app.js`. Individual pages are in `quizzes/`. Images load from Unsplash. Contact: `thevasudevcontact@gmail.com`.

Privacy, Terms, Cookies, and Disclaimer pages are linked in the site footer.
