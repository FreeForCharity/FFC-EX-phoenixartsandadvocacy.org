import type { Metadata } from 'next'
import Link from 'next/link'
import { siteConfig, siteUrl } from '@/lib/site.config'
import { pageMetadata } from '@/lib/pageMetadata'
import ContactDetails from '@/components/policy/ContactDetails'
import SupportingOrgDisclosure from '@/components/policy/SupportingOrgDisclosure'
import ContactEmail from '@/components/policy/ContactEmail'
import { PolicyHeading, PolicyLink, PolicyList, PolicyP } from '@/components/policy/PolicyText'

export const metadata: Metadata = pageMetadata({
  title: 'Privacy Policy',
  description: `Privacy Policy for ${siteConfig.name}`,
  path: '/privacy-policy',
})

/**
 * Written for what this site does, not the template's text: the pages are a
 * static copy of the charity's own site with a Google Analytics tag, a
 * Mailchimp newsletter box and a Givebutter donate link. It has no forms of its
 * own, no comments, no sign-in, no advertising tags and no session recording.
 * Change this page when any of that changes.
 */
export default function PrivacyPolicy() {
  return (
    <main id="main-content" className="pt-[140px] pb-[54px]">
      <div className="py-[27px] w-[90%] md:w-[80%] mx-auto">
        <div className="aria-font">
          <h1 className="text-[30px] text-[#333] pb-[10px] leading-[1em] font-[500]">
            <strong>Privacy Policy</strong>
          </h1>
          <PolicyP>
            <em>Effective Date: December 26, 2026</em>
          </PolicyP>

          <PolicyHeading n={1}>Introduction</PolicyHeading>
          <PolicyP>
            At {siteConfig.name}, accessible from{' '}
            {/*
              siteUrl(), not siteConfig.url -- see ContactDetails: the origin
              alone drops the GitHub Pages base path and links off this site.
            */}
            <a href={siteUrl('/')} className="text-[#0062cc] underline">
              {siteUrl('/')}
            </a>
            , we take your privacy seriously. This policy says what information this website
            collects, how it is used, and what you can ask us to do about it. It covers{' '}
            {siteConfig.name} and this website only.
          </PolicyP>

          <PolicyHeading n={2}>Who We Are, and How This Site Is Provided</PolicyHeading>
          <PolicyP>
            {siteConfig.name} is the organization responsible for this website and for the personal
            data described in this policy.
          </PolicyP>
          <ContactDetails />
          <div className="pt-[14px]">
            <SupportingOrgDisclosure />
          </div>

          <PolicyHeading n={3}>Information This Website Collects</PolicyHeading>
          <PolicyP>
            You can read every page without telling us who you are. This site has no visitor
            comments, no user accounts and no sign-in.
          </PolicyP>
          <PolicyList>
            <li>
              <strong>Newsletter.</strong> If you type your email address into the newsletter box
              and press Subscribe, it goes to Mailchimp, the service that keeps our mailing list and
              sends our emails. Every email has a link to unsubscribe. See the{' '}
              <PolicyLink href="https://www.intuit.com/privacy/statement/">
                privacy statement of Intuit, which owns Mailchimp
              </PolicyLink>
              .
            </li>
            <li>
              <strong>Donations.</strong> The Donate buttons take you to our page on Givebutter,
              which collects your name, contact and payment details and shares what we need to thank
              you and keep our records. This website never sees your card number. See{' '}
              <PolicyLink href="https://givebutter.com/privacy">
                Givebutter&apos;s privacy policy
              </PolicyLink>
              .
            </li>
            <li>
              <strong>Messages on social media.</strong> The contact page links to our Facebook,
              Instagram and LinkedIn pages. What you send there is also covered by that
              service&apos;s own privacy policy.
            </li>
            <li>
              <strong>Website statistics.</strong> This site uses Google Analytics to count visits
              and see which pages are read. Until you press Accept on the cookie notice, Google
              Analytics sets no cookies here and gets only cookie-free signals, such as that a page
              was opened. If you accept, it sets the cookies listed in our{' '}
              <Link href="/cookie-policy" className="text-[#0062cc] underline">
                Cookie Policy
              </Link>
              . Advertising features are switched off for every visitor, whatever you choose. See{' '}
              <PolicyLink href="https://policies.google.com/privacy">
                Google&apos;s privacy policy
              </PolicyLink>
              .
            </li>
          </PolicyList>

          <PolicyHeading n={4}>How We Use It</PolicyHeading>
          <PolicyList>
            <li>To send the newsletter to people who signed up for it.</li>
            <li>To process, thank you for and keep records of donations.</li>
            <li>To answer messages sent to us.</li>
            <li>To keep the website working and learn which pages are useful.</li>
          </PolicyList>

          <PolicyHeading n={5}>Who We Share It With</PolicyHeading>
          <PolicyP>
            We do not sell or rent personal information, and this website does not share it for
            advertising. It is seen only by the services named in this policy, which handle it for
            us, and by public authorities when the law requires it.
          </PolicyP>

          <PolicyHeading n={6}>How Long It Is Kept</PolicyHeading>
          <PolicyP>
            Newsletter addresses are kept until you unsubscribe or ask us to remove yours. Donation
            records are kept as long as tax and accounting law requires. How long each cookie lasts
            is in our Cookie Policy.
          </PolicyP>

          <PolicyHeading n={7}>Your Rights</PolicyHeading>
          <PolicyP>
            Wherever you live, you can ask us for a copy of the personal information we hold about
            you, ask us to correct or delete it, and withdraw a consent you gave. Depending on where
            you live, for example in California, the European Union or the United Kingdom, the law
            may give you further rights, including the right to complain to your data protection
            authority. We will not treat you differently for using them.
          </PolicyP>
          <PolicyP>
            To ask, contact us through <ContactEmail className="text-[#0062cc] underline" />. We may
            need to check that a request comes from you. To change your choice about statistics
            cookies, use the Cookie settings link at the bottom of any page.
          </PolicyP>

          <PolicyHeading n={8}>Children&apos;s Privacy</PolicyHeading>
          <PolicyP>
            Our programs serve young people, but this website is not meant to collect information
            from children. Please do not sign up for the newsletter or donate if you are under 13.
            If you believe a child under 13 has given us personal information through this website,
            contact us and we will delete it.
          </PolicyP>

          <PolicyHeading n={9}>Security</PolicyHeading>
          <PolicyP>
            This website is served over an encrypted (https) connection and stores no personal
            information of its own. No way of sending or storing information is completely secure,
            so we cannot promise that it always will be.
          </PolicyP>

          <PolicyHeading n={10}>Links to Other Websites</PolicyHeading>
          <PolicyP>
            Our pages link to other organizations&apos; websites. We do not run those sites, and
            their own privacy policies apply there.
          </PolicyP>

          <PolicyHeading n={11}>Changes to This Policy</PolicyHeading>
          <PolicyP>
            If this policy changes, the new version will be posted on this page with a new effective
            date.
          </PolicyP>

          <PolicyHeading n={12}>Contact Us</PolicyHeading>
          <PolicyP>If you have any questions about this Privacy Policy, please contact us:</PolicyP>
          <ContactDetails />
        </div>
      </div>
    </main>
  )
}
