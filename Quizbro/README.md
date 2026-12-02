# QuizBro

A responsive static quiz website, ready to deploy on Vercel with no build step. Each of the 20 quizzes has its own page and contains 20 questions.

## Ad placements

MyBid banner and web-push placements are wired into the site:

- Web push: site-wide, with the supplied `tEI7Mh.js` service worker at the site root.
- Banner `2032876` (300×250): above each question and alternating in blog articles.
- Banner `2032878` (300×100): library, quiz-page banner, above each Next button, blog header and alternating in articles.

Question placements are recreated for each new question. Ad delivery depends on the MyBid script and browser settings.

## Blog

The blog section contains 15 original articles, each published as its own page. Each article page has a responsive leaderboard plus 12 in-article ad placements. Article content lives in `blog-data.js`; page rendering and ad placements are in `blog.js`.

## Analytics

Google Tag Manager container `GTM-5ZM4VL6B` is loaded on the library, quiz, and legal pages through `analytics.js`. Configure and publish a Google Analytics tag in that container with the correct measurement ID to receive Analytics data.

## Content and contact

Quiz content is in `quizzes.js`; shared behavior is in `app.js`. Individual pages are in `quizzes/`. Images load from Unsplash. Contact: `thevasudevcontact@gmail.com`.

Privacy, Terms, Cookies, and Disclaimer pages are linked in the site footer.
