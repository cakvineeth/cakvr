import type React from "react"

// Shared layout for the privacy policy and terms of use pages.
export default function LegalPage({
  title,
  updated,
  children,
}: {
  title: string
  updated: string
  children: React.ReactNode
}) {
  return (
    <div className="bg-white py-16 md:py-20">
      <article className="mx-auto max-w-3xl px-4 sm:px-6">
        <h1 className="mb-2 text-3xl font-bold text-ca-darkBlue md:text-4xl">{title}</h1>
        <p className="mb-10 text-sm text-gray-500">Last updated: {updated}</p>
        <div className="space-y-6 leading-7 text-gray-700 [&_h2]:pt-4 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-ca-darkBlue [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_a]:text-ca-purple [&_a]:underline">
          {children}
        </div>
      </article>
    </div>
  )
}
