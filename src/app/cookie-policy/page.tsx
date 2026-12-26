import type { Metadata } from 'next'
import Link from 'next/link'
import { siteConfig } from '@/lib/site.config'
import ContactDetails from '@/components/policy/ContactDetails'
import { PolicyHeading, PolicyLink, PolicyList, PolicyP } from '@/components/policy/PolicyText'
import { pageMetadata } from '@/lib/pageMetadata'

export const metadata: Metadata = pageMetadata({
  title: 'Cookie Policy',
  description: `Cookie Policy for ${siteConfig.name}`,
  path: '/cookie-policy',
})

// Update this date when the policy changes
const LAST_UPDATED = 'December 26, 2026'

const cell = 'text-left align-top p-[8px] border border-[#ddd]'

/**
 * Lists the cookies this site really sets: its own consent cookie, and Google
 * Analytics' two after Accept. The consent default is 'denied' for every
 * visitor (see the gtag block at the top of each page under public/), and the
 * advertising signals are never granted.
 */
export default function CookiePolicy() {
  return (
    <main id="main-content" className="pt-[140px] pb-[54px]">
      <div className="py-[27px] w-[90%] md:w-[80%] mx-auto">
        <div className="aria-font">
          <h1 className="text-[30px] text-[#333] pb-[10px] leading-[1em] font-[500]">
            <strong>Cookie Policy</strong>
          </h1>
          <PolicyP>
            <em>Last Updated: {LAST_UPDATED}</em>
          </PolicyP>

          <PolicyHeading n={1}>What Are Cookies?</PolicyHeading>
          <PolicyP>
            Cookies are small text files that a website places on your device. Some last until you
            close your browser, and others stay for a set time.
          </PolicyP>

          <PolicyHeading n={2}>The Cookies This Site Uses</PolicyHeading>
          <div className="overflow-x-auto">
            <table className="w-full text-[14px] text-[#666] leading-[24px]">
              <thead>
                <tr>
                  <th className={cell}>Cookie</th>
                  <th className={cell}>What it does</th>
                  <th className={cell}>When it is set</th>
                  <th className={cell}>How long it lasts</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={cell}>cookie-consent</td>
                  <td className={cell}>Remembers your answer to the cookie notice</td>
                  <td className={cell}>When you press Accept or Decline</td>
                  <td className={cell}>12 months</td>
                </tr>
                <tr>
                  <td className={cell}>_ga</td>
                  <td className={cell}>Google Analytics: tells one visitor from another</td>
                  <td className={cell}>Only after you press Accept</td>
                  <td className={cell}>2 years</td>
                </tr>
                <tr>
                  <td className={cell}>_ga_*</td>
                  <td className={cell}>Google Analytics: keeps track of a visit</td>
                  <td className={cell}>Only after you press Accept</td>
                  <td className={cell}>2 years</td>
                </tr>
              </tbody>
            </table>
          </div>
          <PolicyP>
            This site sets no advertising cookies and records no sessions. Before you choose, or
            after you decline, Google Analytics gets only cookie-free signals, such as that a page
            was opened.
          </PolicyP>

          <PolicyHeading n={3}>How to Change Your Choice</PolicyHeading>
          <PolicyList>
            <li>
              Use the <strong>Cookie settings</strong> link at the bottom of any page and press
              Accept or Decline. Declining also deletes the Google Analytics cookies this site set.
            </li>
            <li>
              Block or delete cookies in your browser&apos;s settings. The site works without them.
            </li>
            <li>
              Install Google&apos;s{' '}
              <PolicyLink href="https://tools.google.com/dlpage/gaoptout">
                Analytics opt-out add-on
              </PolicyLink>{' '}
              to opt out on every website.
            </li>
          </PolicyList>

          <PolicyHeading n={4}>Other Websites</PolicyHeading>
          <PolicyP>
            When you follow a link to another site, such as Givebutter to donate or one of our
            social media pages, that site may set its own cookies under its own policy.
          </PolicyP>

          <PolicyHeading n={5}>Changes to This Policy</PolicyHeading>
          <PolicyP>
            If the cookies on this site change, this page will be updated with a new date.
          </PolicyP>

          <PolicyHeading n={6}>Contact Us</PolicyHeading>
          <PolicyP>
            Our{' '}
            <Link href="/privacy-policy" className="text-[#0062cc] underline">
              Privacy Policy
            </Link>{' '}
            says how we handle personal information. If you have questions about cookies, please
            contact us:
          </PolicyP>
          <ContactDetails />
        </div>
      </div>
    </main>
  )
}
