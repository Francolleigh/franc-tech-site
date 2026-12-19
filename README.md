# Franc Tech website (HOMIE)

Static website for franc-tech.com: plain HTML and CSS, no build step. Hosted on GitHub Pages.

## Pages
- `index.html`: Home (hero, demo video coming soon, features, builders and homeowners, early adopter signup, FAQ)
- `about.html`: About (story, prototype photo, founders, values)
- `blog.html`: Blog (featured post, posts, category filters, newsletter signup)
- `contact.html`: Contact (form and details)
- `posts/first-step.html`: the Nov 17, 2025 blog post
- `assets/`: styles, script, logo, pictures

## Before going live
1. **Forms.** Create a free account at https://formspree.io, make 3 forms (Trial, Contact, Newsletter), and replace
   `YOUR_TRIAL_FORM_ID`, `YOUR_CONTACT_FORM_ID` and `YOUR_NEWSLETTER_FORM_ID` in the form `action` URLs.
   Until then, the forms show their thank-you message but send nothing.
2. **Fill the [brackets]:** trial offer, number of homes, founding story, founder bios, launch area, hours, FAQ answers.
3. **Social links:** replace `href="#"` on Instagram, TikTok and LinkedIn.
4. **Founder photos:** add them to `assets/` and swap the grey "photo" boxes on the About page for `<img>` tags.
5. **Blog post:** paste the text of the first post into `posts/first-step.html`.
6. **Demo video:** when ready, swap the `.video-box` in `index.html` for the YouTube embed noted in the comment there.

## Custom domain
GitHub repository Settings > Pages: deploy from the `main` branch, root folder, and set the custom domain to franc-tech.com.
Then at your domain provider, add the DNS records GitHub lists (four A records for the bare domain, and a CNAME for www
pointing to `<your-username>.github.io`). Tick "Enforce HTTPS" once the certificate is ready.
