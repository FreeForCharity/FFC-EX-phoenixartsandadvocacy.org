import React from 'react'

/** The heading, paragraph and list styles the policy pages share. */

export function PolicyHeading({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <h2 className="text-[26px] leading-[32px] font-[700] text-[#333] mt-[20px] mb-[10px]">
      {n}. {children}
    </h2>
  )
}

export function PolicyP({ children }: { children: React.ReactNode }) {
  return <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">{children}</p>
}

export function PolicyList({ children }: { children: React.ReactNode }) {
  return (
    <ul className="list-disc pl-[20px] space-y-[6px] pb-[1em] text-[14px] text-[#666] leading-[24px] font-[500]">
      {children}
    </ul>
  )
}

export function PolicyLink({ href, children }: { href: string; children?: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-[#0062cc] underline break-words"
    >
      {children ?? href}
    </a>
  )
}
