const legalFooter=`<footer class="site-footer legal-footer"><a class="brand" href="index.html"><span class="brand-mark">Q<span>!</span></span><span>QuizBro</span></a><p>For minds that like to wander.</p><nav><a href="privacy.html">Privacy</a><a href="terms.html">Terms</a><a href="cookies.html">Cookies</a><a href="disclaimer.html">Disclaimer</a><a href="mailto:thevasudevcontact@gmail.com">Contact</a></nav><small>© ${new Date().getFullYear()} QuizBro.</small></footer>`;
document.body.insertAdjacentHTML('beforeend',legalFooter);

const socialBar=document.createElement('script');socialBar.dataset.cfasync='false';socialBar.src='https://bauval.org/14/be913b773e75bfb248aa68f4d5a7dc23';document.body.appendChild(socialBar);
