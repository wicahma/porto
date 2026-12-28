import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — MCP Core",
  description:
    "Privacy policy for MCP Core, a personal automation application operated by Teguh Dwi Cahya Kusuma.",
  // This page exists for Google's OAuth verification review, not for search
  // traffic. Keep it out of every index: noindex meta plus the X-Robots-Tag
  // header (set in next.config.ts), and deliberately no robots.txt disallow —
  // blocking the crawl would stop crawlers from ever seeing the noindex.
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export const dynamic = "force-static";

export default function McpPolicyPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-16 leading-relaxed">
      <h1 className="mb-2 text-3xl font-bold">Privacy Policy — MCP Core</h1>
      <p className="mb-8 text-sm opacity-70">
        <em>Last updated: 25 December 2026</em>
      </p>

      <p className="mb-6">
        MCP Core is a personal automation application operated by Teguh Dwi
        Cahya Kusuma (&ldquo;the operator&rdquo;) for the operator&rsquo;s own
        use. It is not a public service and does not offer accounts to third
        parties.
      </p>

      <h2 className="mb-3 mt-10 text-xl font-semibold">
        What data the application accesses
      </h2>
      <p className="mb-6">
        With the account owner&rsquo;s explicit authorization through Google
        OAuth, MCP Core may access the owner&rsquo;s own Google account data
        through Google APIs, which can include Gmail, Google Calendar, Google
        Drive, Google Sheets, Google Docs, and Google Contacts (People API).
        Access is limited to the scopes the owner approves on the Google
        consent screen.
      </p>

      <h2 className="mb-3 mt-10 text-xl font-semibold">How data is used</h2>
      <p className="mb-6">
        Data is used solely to provide personal productivity automation for the
        account owner, such as reading and organizing email, calendar events,
        files, spreadsheets, documents, and contacts at the owner&rsquo;s
        request. Data is processed on the owner&rsquo;s own devices and home
        server.
      </p>

      <h2 className="mb-3 mt-10 text-xl font-semibold">Data sharing</h2>
      <p className="mb-6">
        MCP Core does not sell, rent, or share Google user data with third
        parties. Data is not used for advertising. Data may be processed by AI
        services only when the owner explicitly invokes an AI feature, and only
        to the extent needed to fulfill that request.
      </p>

      <h2 className="mb-3 mt-10 text-xl font-semibold">
        Storage and retention
      </h2>
      <p className="mb-6">
        OAuth tokens are stored on the owner&rsquo;s own infrastructure with
        restricted file permissions. Cached data, if any, is kept only as long
        as needed for the owner&rsquo;s automation and can be deleted by the
        owner at any time.
      </p>

      <h2 className="mb-3 mt-10 text-xl font-semibold">Revoking access</h2>
      <p className="mb-6">
        The owner can revoke MCP Core&rsquo;s access at any time from{" "}
        <a
          className="underline"
          href="https://myaccount.google.com/permissions"
        >
          Google Account permissions
        </a>
        . Revocation immediately invalidates the application&rsquo;s refresh
        token.
      </p>

      <h2 className="mb-3 mt-10 text-xl font-semibold">Contact</h2>
      <p>
        Questions about this policy:{" "}
        <a className="underline" href="mailto:teguh.dc.kusuma@gmail.com">
          teguh.dc.kusuma@gmail.com
        </a>
      </p>
    </main>
  );
}
