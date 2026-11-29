# Bridge to Smiles

A responsive, single-page website introducing Bridge to Smiles and its information and referral support for children and families seeking affordable dental care.

## Technology

The site uses semantic HTML5, CSS3, and vanilla JavaScript. No build step or package installation is required.

## Project structure

```text
index.html       Page content and structure
css/styles.css   Brand styles and responsive layouts
js/script.js     Mobile navigation, contact form, inquiry fields, and footer year
assets/images/   Original photographs used by the site
assets/logos/    Reserved for approved logo assets
```

## Preview locally

Open the project folder in VS Code and start the Live Server extension from `index.html`. You can also open `index.html` directly in a browser.

## Website sections

- **Home:** introduction and calls to action.
- **About:** mission and founding story.
- **How We Help:** information about referral and navigation support.
- **Get Involved:** invitations to dental offices, donors, sponsors, and volunteers.
- **Contact:** privacy guidance and a contact form.

## Updating the site

Edit page content and navigation in `index.html`; adjust colors, spacing, and responsive presentation in `css/styles.css`. Update the small interactions in `js/script.js`. Add approved original photos to `assets/images/` and reference them from the page; the selected photos are displayed with reversible CSS sizing and cropping. The header and footer currently use a temporary text wordmark because no approved logo file is present.

## Contact form

The contact form sends a `FormData` POST to Formspree using JavaScript and displays an on-page status. Formspree stores submissions and can email them to the form's target email address. Family-only fields are omitted for other inquiry types. Visitors should not include sensitive medical or insurance information.

The endpoint is the `action` attribute of the contact form in `index.html`. To change it, replace it with the new form's HTTPS endpoint from the Formspree dashboard. No account credentials belong in the site code.

Before launch, verify the form's target email and account email, and review spam protection and domain restrictions in the Formspree dashboard. The form includes Formspree's `_gotcha` honeypot; if enabling a CAPTCHA, confirm that it works with this asynchronous form and configure any required site integration. Do not assume Formspree makes the site HIPAA compliant.

To test, open the contact page on the deployed site, complete the form with non-sensitive test information, and submit it manually. Confirm the on-page success message and check both the Formspree dashboard and the target inbox. A success message alone does not confirm email delivery.

## Before deployment

Confirm the approved logo, public contact details, service area, and the accuracy of available services. Obtain approval for the site content and photos, then choose hosting and domain arrangements. Review contact form privacy and spam protections before launch.
