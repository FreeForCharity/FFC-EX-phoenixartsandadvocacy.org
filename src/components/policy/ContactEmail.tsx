import React from 'react'
import { isPending, mailtoHref, siteConfig, sitePath } from '@/lib/site.config'

/**
 * The organization's contact email as a `mailto:` link, for prose on the
 * policy and error pages.
 *
 * While the email is still awaiting the charity (listed in
 * `siteConfig.pending`) `contactEmail` is empty, and a bare link would render
 * as an empty `mailto:` with no text: nothing to read, nothing to send to, and
 * an unnamed link to a screen reader. A link to the site's own contact page is
 * shown instead, so a reader still has a way to reach the charity. (That page
 * is part of the static copy under public/, not a Next route, hence sitePath().)
 * An empty email that is not pending is a config error (the site.config tests
 * reject it); it renders nothing rather than an empty link.
 */
export default function ContactEmail({ className }: { className: string }) {
  if (siteConfig.contactEmail.trim()) {
    return (
      <a href={mailtoHref()} className={className}>
        {siteConfig.contactEmail}
      </a>
    )
  }
  return isPending('email') ? (
    <a href={sitePath('/contact/')} className={className}>
      our contact page
    </a>
  ) : null
}
