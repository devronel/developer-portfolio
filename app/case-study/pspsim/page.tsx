import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, File } from "lucide-react";

import { ButtonLink } from "@/components/site/button-link";
import { Container } from "@/components/site/container";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { WindowFrame } from "@/components/site/window-frame";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { title } from "process";

export const metadata: Metadata = {
  title: "PSPSim - Case Study",
  description: "A sandbox payment provider with API keys, hosted checkout, and signed webhooks, built to test payment flows without real money.",
  alternates: { canonical: "/case-study/pspsim" },
  openGraph: {
    type: "article",
    title: "PSPSim - Case Study",
    description: "A sandbox payment provider with API keys, hosted checkout, and signed webhooks, built to test payment flows without real money.",
    url: "/case-study/pspsim",
  },
};

const pageHeader = {
  breadcrumb: "pspsim",
  label: "case study · personal project",
  title: "PSPSim",
  subtitle: "A sandbox payment provider with API keys, hosted checkout, and signed webhooks, built to test payment flows without real money.",
  tags: ["Java", "Spring Boot", "Spring Security", "MySQL", "Tailwind CSS"],
  facts: [
    { label: "type", value: "Payment gateway simulator" },
    { label: "role", value: "Solo developer" },
    { label: "stack", value: "Java, Spring Boot, MySQL, Tailwind CSS" },
    { label: "period", value: "2026" },
  ],
};

const tableOfContents = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "The problem" },
  { id: "scope", label: "Scope" },
  { id: "design-process", label: "Design process" },
  { id: "architecture", label: "Architecture" },
  { id: "key-decisions", label: "Key decisions" },
  { id: "challenges", label: "Challenges" },
  { id: "getting-started", label: "Getting started" },
  { id: "usage", label: "Using it in a real project" },
  { id: "results", label: "Results" },
  { id: "next-steps", label: "What I'd do next" },
  { id: "learnings", label: "What I learned" },
];

const overview = {
  paragraphs: [
    `PSPSim is a sandbox payment service provider (PSP) I built to learn how real payment systems work. 
    A merchant uses an API key to create payments, and the customer is sent to a hosted checkout page. 
    PSPSim then notifies the merchant with signed webhooks. No real money moves and no bank is connected.`
  ],
};

const problem = {
  paragraphs: [
    `While building my e-commerce store, I used PayMongo to test my checkout flow. My account was deactivated after a long period with no real transactions. I could have opened a new account or switched to another provider, but I didn't want my testing to depend on an account that can be closed for being inactive, and I wanted to understand what happens behind a payment API.`,
    `So I built my own payment provider simulator, one I control, with unlimited test payments. Building it meant making the decisions a real payment provider has to make.`
  ],
};

const scope = {
  groups: [
    {
      label: "In scope for v1",
      items: [
        "Payment API with API key authentication",
        "Hosted checkout page",
        "Simulated success and failure",
        "Signed webhooks with retries",
        "Idempotency-Key to avoid duplicate payments"
      ],
    },
    {
      label: "Out of scope for v1",
      items: [
        "Merchant signup",
        "Login and Dashboard",
        "Merchant and API keys are created in seeder during application boot up"
      ],
    },
    {
      label: "Non-goals",
      items: [
        "Processing real payments",
        "Handling card data",
        "Connecting to bank"
      ],
    },
  ],
};

const designProcess = {
  intro: `Before writing code, I drew sequence diagrams for the flows that were hard to keep in my head: creating a payment, paying at checkout, and webhook delivery with retries. I also made a state diagram for payment statuses and an ERD. I skipped diagrams for simple flows, because a diagram should explain something that isn't obvious.`,
  images: [
    {
      caption: "PSPSim Create Payment UML Diagram",
      alt: "PSPSim create payment process using UML diagram",
      src: "/case-study/pspsim/PSPSim_Create_Payment_UML.png",
      type: "image"
    },
    {
      caption: "PSPSim Pay at Checkout UML Diagram",
      alt: "PSPSim pay at checkout process using UML diagram",
      src: "/case-study/pspsim/PSPSim_Pay_At_Checkout_UML.png",
      type: "image"
    },
    {
      caption: "PSPSim Webhook Delivery UML Diagram",
      alt: "PSPSim webhook delivery using UML diagram",
      src: "/case-study/pspsim/PSPSim_Webhook_Delivery_UML.png",
      type: "image"
    },
    {
      caption: "PSPSim ERD",
      alt: "PSPSim ERD",
      src: "/case-study/pspsim/PSPSim_ERD.pdf",
      type: "pdf"
    },
  ],
};

const architectures = [
  {
    id: 1,
    intro: "PSPSim serves three kinds of callers, and each gets its own security rules:",
    columns: ["Caller", "Access", "How it is protected"],
    rows: [
      ["Merchant's Server", "/api/**", "Secret API key in the Authorization header"],
      ["Customer at checkout", "/checkout/**", "Public, with an unguessable payment ID as the access token"],
      ["Merchant's team", "Not built yet", "v1 merchants and keys come from a seed script"],
    ],
    outro: "The flow: the merchant's server creates a payment and receives a checkoutUrl. The customer pays on the hosted page. PSPSim updates the payment and sends the webhooks to the merchant’s server in asynchronous way and uses a scheduler that runs every 30 seconds to retry the delivery of webhooks to the merchant's server.",
  }
];

const keyDecisions = [
  {
    title: "Merchant API keys",
    description: "API keys are hashed with SHA-256, not bcrypt. Keys are generated from 32 random bytes, so they can't be guessed, and a fast hash is enough. Bcrypt adds a random salt, which would make it impossible to look a key up by its hash. Keys are shown once, when the seeder creates them, and only the hash is stored.",
  },
  {
    title: "Money stored as integers",
    description: "Money is stored as integers in minor units. PHP 100.00 is stored as 10000, always with a currency code. This avoids floating point rounding errors and matches how real PSP APIs work. Conversion to pesos happens only where a person reads the amount.",
  },
  {
    title: "Payment have public id",
    description: "Payments have two IDs. An auto increment integer is the primary key for joins. A separate random public_id (pay_...) appears in checkout URLs and API responses, so nobody can guess other payments by changing a number.",
  },
  {
    title: "Used Idempotency-Key",
    description: "Idempotency keys prevent duplicate payments. A merchant can retry with the same Idempotency Key and get the original payment back. I store a hash of the request body, so reusing a key with different data returns a conflict."
  },
  {
    title: "Conditional Update for Status",
    description: "Status changes are conditional updates, not load and save. Updating WHERE status = 'pending' and checking the row count means a double click or two open tabs can only succeed once, and the request that loses creates no webhook."
  },
  {
    title: "Webhooks saved in same transaction of payment status changed",
    description: "Webhooks are saved in the same transaction as the status change. The delivery row is queued together with the payment update, and a scheduled job sends it later. If the app crashes, a merchant is never told about a payment that didn't happen, and a status never changes without an event."
  },
  {
    title: "Signed Webhooks",
    description: "Signed webhooks. Each webhook carries an HMAC-SHA256 signature of the raw body, using the merchant's secret. The same body and event ID are sent on every retry. My docs show merchants how to verify it and why they should deduplicate on the event ID."
  },
  {
    title: "All timestamps used UTC",
    description: "All timestamps are UTC Instant. I moved away from LocalDateTime after realizing that a server in another time zone could make a 30 minute expiry last in 8 hours. Local time is only used for display."
  },
  {
    title: "Host Checkout is Public",
    description: "Checkout is public on purpose. Customers have no account, so the unguessable ID is the access token, backed by expiry, status checks and server side validation. The browser never decides the amount, the merchant or the redirect URL."
  },
  {
    title: "Failed payment can't be retry",
    description: "v1 keeps failed payments final. A failed payment can't be retried, and the merchant creates a new payment instead. I knew real checkouts allow another card, so I documented a v2 design with an attempts table instead of building it early."
  },
  {
    title: "The Schema is ready for merchant onboarding",
    description: "The schema is ready for onboarding. I designed users, merchants and API keys as separate tables, with one user owning many merchants."
  }
];

const challenges = [
  {
    lead: "Concurrency:",
    detail: "Realizing that checking a status and then updating it isn't safe, and that the update's row count is what settles the race.",
  },
  {
    lead: "Error handling:",
    detail: "Every failure was a 500 until I added a global exception handler with consistent error types and messages that never expose internals.",
  },
  {
    lead: "Security chains:",
    detail: "Keeping API key authentication separate from the public checkout, and making sure routes outside both chains aren't left open.",
  },
  {
    lead: "Authentication layers:",
    detail: "I first assumed the API key header should be read in the controller. Moving the check into a filter before the controller taught me how authentication and authorization differ.",
  },
];

const gettingStarted = {
  steps: [
    "Dummy step one. Replace with a real setup step.",
    "Dummy step two. Replace with a real setup step.",
    "Dummy step three. Replace with a real setup step.",
  ],
  code: `# Dummy commands — replace with real setup commands
npm install
npm run dev`,
};

const usage = {
  paragraph: `I'm using PSPSim as the payment provider simulation in my own e-commerce store to simulate payment without limit. The store talks to payments through a contract, a fixed set of methods like "process a payment". Each provider, such as PayMongo and PSPSim, has its own code that follows that contract. This means I can switch from PayMongo to PSPSim by changing one configuration setting, without changing the rest of the store.`
};

const results = {
  columns: ["Feature", "Status"],
  rows: [
    { feature: "API key authentication", status: "Done" },
    { feature: "Create payment with idempotency", status: "Done" },
    { feature: "Fetch payment", status: "Done" },
    { feature: "Hosted checkout page", status: "Done" },
    { feature: "Simulate success and failure", status: "Done" },
    { feature: "Webhook delivery with retries", status: "Done" },
    { feature: "Payment expiry job", status: "Done" },
    { feature: "Automated tests", status: "Pending" },
    { feature: "Merchant onboarding", status: "Pending (seed script in v1)" }
  ],
  demo: {
    label: "PSPSim Demo Video",
    note: "This is Demo video of my e-commerce project that use PSPSim as its payment service provider",
    linkLabel: "Watch demo",
    href: "/case-study/pspsim/PSPSim_Integration_Demo.mp4",
  },
};

const nextSteps = [
  "Automated tests for idempotency, double-pay protection, and expiry",
  "Merchant onboarding: signup, login, and API key management",
  "Retry after a decline, using a payment attempts table",
  "Refunds for succeeded payments",
];

const learnings = {
  paragraph: "Building PSPSim taught me that payment systems are mostly about what happens when things go wrong. Requests get retried, users double-click, and servers crash halfway through an update, and each of those can mean charging someone twice or losing a payment. I learned to design for those cases first, to put security rules in the structure of the system instead of in individual endpoints, and to scope a first version deliberately and document its trade-offs honestly."
};

/* -------------------------------------------------------------------------- */
/* LAYOUT — you usually don't need to edit below this line.                    */
/* -------------------------------------------------------------------------- */

function statusVariant(status: string): "secondary" | "outline" {
  if (status.toLowerCase() === "done") return "secondary";
  return "outline";
}

export default function PspsimCaseStudyPage() {
  return (
    <>
      {/* PAGE HEADER */}
      <section
        id="top"
        aria-labelledby="case-study-title"
        className="relative overflow-hidden border-b border-border"
      >
        <div
          aria-hidden="true"
          className="bg-grid pointer-events-none absolute inset-0 mask-[radial-gradient(ellipse_at_top,black,transparent_72%)]"
        />
        <Container className="relative grid gap-12 py-16 md:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-16">
          <Reveal>
            <nav aria-label="Breadcrumb" className="font-mono text-xs text-muted-foreground">
              <Link href="/#projects" className="transition-colors hover:text-foreground">
                projects
              </Link>
              <span aria-hidden="true" className="mx-1.5 text-muted-foreground/50">/</span>
              <span aria-current="page">{pageHeader.breadcrumb}</span>
            </nav>

            <p className="mt-8 font-mono text-xs text-muted-foreground sm:text-sm">
              <span className="text-primary">{"//"}</span> {pageHeader.label}
            </p>

            <h1
              id="case-study-title"
              className="mt-3 text-4xl font-semibold tracking-tight text-balance sm:text-5xl"
            >
              {pageHeader.title}
            </h1>

            <p className="mt-5 max-w-xl text-base text-pretty text-muted-foreground sm:text-lg">
              {pageHeader.subtitle}
            </p>

            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tags">
              {pageHeader.tags.map((tag) => (
                <li key={tag}>
                  <Badge variant="secondary" className="font-mono text-[11px]">
                    {tag}
                  </Badge>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ButtonLink href="/#projects" variant="outline" size="sm">
                <ArrowLeft aria-hidden="true" />
                Back to projects
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <WindowFrame title="pspsim/README.md" meta="case study">
              <p className="font-mono text-xs text-muted-foreground">
                <span className="text-primary">$</span> cat project.md
              </p>
              <dl className="mt-4 divide-y divide-border border-y border-border">
                {pageHeader.facts.map((fact) => (
                  <div key={fact.label} className="grid grid-cols-[5.5rem_1fr] gap-3 py-2">
                    <dt className="font-mono text-[11px] text-muted-foreground">{fact.label}</dt>
                    <dd className="text-xs text-pretty">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </WindowFrame>
          </Reveal>
        </Container>
      </section>

      {/* TABLE OF CONTENTS */}
      <nav aria-label="Table of contents" className="border-b border-border py-6">
        <Container>
          <p className="font-mono text-xs text-muted-foreground">
            <span className="text-primary">{"//"}</span> contents
          </p>
          <ul className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
            {tableOfContents.map((item, index) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="inline-flex items-baseline gap-2 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
                >
                  <span className="text-primary/80">{String(index + 1).padStart(2, "0")}</span>
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      {/* 1. OVERVIEW */}
      <section
        id="overview"
        aria-labelledby="overview-title"
        className="scroll-mt-20 border-b border-border py-20 md:py-20"
      >
        <Container>
          <SectionHeading
            index="01"
            label="overview"
            title="Project overview"
            titleId="overview-title"
          />
          <Reveal>
            <div className="text-sm text-pretty text-muted-foreground sm:text-base">
              {overview.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 2. THE PROBLEM */}
      <section
        id="problem"
        aria-labelledby="problem-title"
        className="scroll-mt-20 border-b border-border py-20 md:py-28"
      >
        <Container>
          <SectionHeading
            index="02"
            label="the problem"
            title="The problem"
            titleId="problem-title"
          />
          <Reveal>
            <div className="space-y-5 text-sm text-pretty text-muted-foreground sm:text-base">
              {problem.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 3. SCOPE */}
      <section
        id="scope"
        aria-labelledby="scope-title"
        className="scroll-mt-20 border-b border-border py-20 md:py-28"
      >
        <Container>
          <SectionHeading
            index="03"
            label="scope"
            title="Scope"
            titleId="scope-title"
          />
          <div className="grid gap-4 md:grid-cols-3">
            {scope.groups.map((group, index) => (
              <Reveal key={group.label} delay={index * 40} className="h-full">
                <div className="h-full border border-border bg-card p-5">
                  <p className="font-mono text-xs text-muted-foreground">
                    <span className="text-primary">{"//"}</span> {group.label.toLowerCase()}
                  </p>
                  <h3 className="mt-3 text-sm font-medium">{group.label}</h3>
                  <ul className="mt-4 space-y-2.5">
                    {group.items.map((item) => (
                      <li key={item} className="flex gap-2.5 text-sm text-muted-foreground">
                        <span
                          aria-hidden="true"
                          className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                        />
                        <span className="text-pretty">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 4. DESIGN PROCESS */}
      <section
        id="design-process"
        aria-labelledby="design-process-title"
        className="scroll-mt-20 border-b border-border py-20 md:py-28"
      >
        <Container>
          <SectionHeading
            index="04"
            label="design process"
            title="Design process"
            titleId="design-process-title"
          />
          <Reveal>
            <p className="text-sm text-pretty text-muted-foreground sm:text-base">
              {designProcess.intro}
            </p>
          </Reveal>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {designProcess.images.map((image, index) => (
              <Reveal key={image.caption} delay={index * 40}>
                <Link href={image.src}>
                  {
                    image.type === "image" ? (
                      <figure className="border border-border bg-card">
                        <div className="relative w-full h-75">
                          <Image 
                            src={image.src} 
                            alt={image.alt} 
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover" 
                          />
                        </div>
                        <figcaption className="px-4 py-3 text-xs text-pretty text-muted-foreground">
                          {image.caption}
                        </figcaption>
                      </figure>
                    ) : (
                      <figure className="border border-border bg-card">
                        <div className="relative w-full h-75 flex items-center justify-center">
                          <div className="flex flex-col items-center gap-2">
                            <File />
                            <p>PSPSim - Entity Relationship Diagram</p>
                          </div>
                        </div>
                        <figcaption className="px-4 py-3 text-xs text-pretty text-muted-foreground">
                          {image.caption}
                        </figcaption>
                      </figure>
                    )
                  }
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. ARCHITECTURE */}
      <section
        id="architecture"
        aria-labelledby="architecture-title"
        className="scroll-mt-20 border-b border-border py-20 md:py-28"
      >
        <Container>
          <SectionHeading
            index="05"
            label="architecture"
            title="Architecture"
            titleId="architecture-title"
          />
          {
            architectures.map(architecture => (
              <div key={architecture.id}>
                <p className=" text-sm text-pretty text-muted-foreground sm:text-base">
                  {architecture.intro}
                </p>

                <Reveal delay={60}>
                  <div className="mt-2 overflow-x-auto border border-border">
                    <table className="w-full min-w-160 border-collapse text-left text-sm">
                      <thead className="bg-muted/40">
                        <tr className="border-b border-border">
                          {architecture.columns.map((column) => (
                            <th
                              key={column}
                              scope="col"
                              className="px-4 py-3 font-mono text-[11px] font-medium text-muted-foreground"
                            >
                              {column}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {architecture.rows.map((row, rowIndex) => (
                          <tr key={rowIndex} className="border-b border-border last:border-b-0">
                            {row.map((cell, cellIndex) => (
                              <td
                                key={`${rowIndex}-${cellIndex}`}
                                className="px-4 py-3 align-top text-sm text-pretty text-muted-foreground"
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Reveal>

                <Reveal delay={100}>
                  <p className="mt-6 text-sm text-pretty text-muted-foreground sm:text-base">
                    {architecture.outro}
                  </p>
                </Reveal>
              </div>
            ))
          }
          <div className="w-full mt-8">
            <Image
              src="/case-study/pspsim/PSPSim_Payments_Architecture_Components.drawio.png"
              alt="Description"
              width={1200}
              height={800}
              sizes="100vw"
              style={{
                width: '100%',
                height: 'auto',
              }}
            />
          </div>
        </Container>
      </section>

      {/* 6. KEY DECISIONS */}
      <section
        id="key-decisions"
        aria-labelledby="key-decisions-title"
        className="scroll-mt-20 border-b border-border py-20 md:py-28"
      >
        <Container>
          <SectionHeading
            index="06"
            label="key decisions"
            title="Key decisions"
            titleId="key-decisions-title"
          />
          <ol className="grid gap-4 sm:grid-cols-2">
            {keyDecisions.map((decision, index) => (
              <Reveal key={decision.title} delay={(index % 2) * 40}>
                <li className="h-full border border-border bg-card p-5">
                  <p className="font-mono text-[11px] text-primary">{String(index + 1).padStart(2, "0")}</p>
                  <h3 className="mt-3 text-sm font-medium">{decision.title}</h3>
                  <p className="mt-2 text-sm text-pretty text-muted-foreground">
                    {decision.description}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {/* 7. CHALLENGES */}
      <section
        id="challenges"
        aria-labelledby="challenges-title"
        className="scroll-mt-20 border-b border-border py-20 md:py-28"
      >
        <Container>
          <SectionHeading
            index="07"
            label="challenges"
            title="Challenges"
            titleId="challenges-title"
          />
          <Reveal>
            <ul className="grid gap-px border border-border bg-border sm:grid-cols-2">
              {challenges.map((challenge, index) => (
                <li key={challenge.lead} className="bg-background p-5">
                  <p className="font-mono text-[11px] text-primary">{String(index + 1).padStart(2, "0")}</p>
                  <p className="mt-3 text-sm text-pretty text-foreground">
                    <span className="font-medium">{challenge.lead}</span>{" "}
                    <span className="text-muted-foreground">{challenge.detail}</span>
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      {/* 8. GETTING STARTED */}
      <section
        id="getting-started"
        aria-labelledby="getting-started-title"
        className="scroll-mt-20 border-b border-border py-20 md:py-28"
      >
        <Container>
          <SectionHeading
            index="08"
            label="getting started"
            title="Getting started"
            titleId="getting-started-title"
          />
          <div>
            <Reveal>
              <ol className="space-y-4">
                <li className="flex gap-3 text-sm text-pretty text-muted-foreground">
                  <span className="font-mono text-primary">
                    01
                  </span>
                  <p>Create an empty database named <span className="font-bold underline">pspsim</span></p>
                </li>
                <li className="flex gap-3 text-sm text-pretty text-muted-foreground">
                  <span className="font-mono text-primary">
                    02
                  </span>
                  <p>Set your database username and password in <span className="font-bold underline">application.yaml</span></p>
                </li>
                <li className="flex gap-3 text-sm text-pretty text-muted-foreground">
                  <span className="font-mono text-primary">
                    03
                  </span>
                  <p>Start the app:</p>
                </li>
                <li>
                  <WindowFrame title="terminal" meta="">
                    <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-muted-foreground">
                      <code>./mvnw spring-boot:run</code>
                    </pre>
                  </WindowFrame>
                </li>
                <li className="flex gap-3 text-sm text-pretty text-muted-foreground">
                  <span className="font-mono text-primary">
                    04
                  </span>
                  <p>On the first startup only, PSPSim creates a demo merchant and prints its API and Webhook key in the console:</p>
                </li>
                <li>
                  <WindowFrame title="terminal" meta="">
                    <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-muted-foreground">
                      <code>
                        =========================================
                      </code>
                    </pre>
                    <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-muted-foreground">
                      <code>
                        PSPSim demo API key: sk_Zk3m9Qw...
                      </code>
                    </pre>
                    <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-muted-foreground">
                      <code>
                        PSPSim Demo Webhook Key: whsec_aZkds2e...
                      </code>
                    </pre>
                    <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-muted-foreground">
                      <code>
                        Copy it now. It will not be shown again.
                      </code>
                    </pre>
                    <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-muted-foreground">
                      <code>
                        =========================================
                      </code>
                    </pre>
                  </WindowFrame>
                  <p className="font-mono text-xs text-primary ml-2 mt-2 block">
                    Note: 
                    <span className="font-mono text-xs text-foreground ml-1">
                      Only the key's hash is stored, so it can't be shown again, and restarting the app won't print it a second time.
                    </span>
                  </p>
                </li>
                <li className="flex gap-3 text-sm text-pretty text-muted-foreground">
                  <span className="font-mono text-primary">
                    05
                  </span>
                  <p>Create a payment with your key:</p>
                </li>
                <li>
                  <WindowFrame title="terminal" meta="">
                    <pre>
                      <code>
                        {[
                          'curl -X POST http://localhost:8081/api/payment \\',
                          '  -H "X-API-KEY: sk_Zk3m9Qw..." \\',
                          '  -H "Content-Type: application/json" \\',
                          '  -H "Idempotency-Key: order-123" \\',
                          '  -d \'{"amount":10000,"currency":"PHP","successUrl":"https://example.com/ok"}\'',
                        ].join('\n')}
                      </code>
                    </pre>
                  </WindowFrame>
                  <p className="font-mono text-xs text-primary ml-2 mt-2 block">
                    The response includes a checkoutUrl:
                  </p>
                </li>
                <li>
                  <WindowFrame title="terminal" meta="">
                    <pre><code>{JSON.stringify(
                      {
                        "id": "pay_8f3k29xqLm4Tz1vB",
                        "status": "PENDING",
                        "amount": 10000,
                        "currency": "PHP",
                        "checkoutUrl": "http://localhost:8081/checkout/pay_8f3k29xqLm4Tz1vB"
                      }, null, 2
                    )}</code></pre>
                  </WindowFrame>
                </li>
                <li className="flex items-start gap-3 text-sm text-muted-foreground">
                  <p className="font-mono text-primary">
                    06
                  </p>
                  <p>Open the <span className="text-foreground">checkoutUrl</span> in your browser and click Simulate success or Simulate failure. The payment status changes, and a webhook is queued for delivery.</p>
                </li>
              </ol>
            </Reveal>
            <div className="mt-6">
              <p className="text-sm">Lost your key? The seeder only runs when the database is empty. Drop the database and start the app again to get a new one.</p>
              <p className="text-sm">Full setup and API docs: <a href="https://github.com/devronel/pspsim" target="_blank" className="font-mono text-sm underline">PSPSim Repository</a></p>
            </div>
          </div>
        </Container>
      </section>

      {/* 9. USING IT IN A REAL PROJECT */}
      <section
        id="usage"
        aria-labelledby="usage-title"
        className="scroll-mt-20 border-b border-border py-20 md:py-28"
      >
        <Container>
          <SectionHeading
            index="09"
            label="using it in a real project"
            title="Using it in a real project"
            titleId="usage-title"
          />
          <Reveal>
            <p className="text-sm text-pretty text-muted-foreground sm:text-base">
              {usage.paragraph}
            </p>
          </Reveal>
        </Container>
      </section>

      {/* 10. RESULTS */}
      <section
        id="results"
        aria-labelledby="results-title"
        className="scroll-mt-20 border-b border-border py-20 md:py-28"
      >
        <Container>
          <SectionHeading
            index="10"
            label="results"
            title="Results"
            titleId="results-title"
          />
          <Reveal>
            <div className="overflow-x-auto border border-border">
              <table className="w-full min-w-120 border-collapse text-left text-sm">
                <thead className="bg-muted/40">
                  <tr className="border-b border-border">
                    {results.columns.map((column) => (
                      <th
                        key={column}
                        scope="col"
                        className="px-4 py-3 font-mono text-[11px] font-medium text-muted-foreground"
                      >
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {results.rows.map((row) => (
                    <tr key={row.feature} className="border-b border-border last:border-b-0">
                      <td className="px-4 py-3 text-sm text-pretty">{row.feature}</td>
                      <td className="px-4 py-3">
                        <Badge
                          variant={statusVariant(row.status)}
                          className="font-mono text-[11px]"
                        >
                          {row.status}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="mt-6 border border-dashed border-border bg-muted/30 p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-mono text-xs text-muted-foreground">{results.demo.label}</p>
                  <p className="mt-1 text-sm text-pretty text-muted-foreground">{results.demo.note}</p>
                </div>
                <ButtonLink
                  href={results.demo.href}
                  target="_blank"
                  variant="outline"
                  size="sm"
                  className="font-mono text-xs"
                >
                  {results.demo.linkLabel}
                  <ArrowUpRight aria-hidden="true" />
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 11. WHAT I'D DO NEXT */}
      <section
        id="next-steps"
        aria-labelledby="next-steps-title"
        className="scroll-mt-20 border-b border-border py-20 md:py-28"
      >
        <Container>
          <SectionHeading
            index="11"
            label="what I'd do next"
            title="What I'd do next"
            titleId="next-steps-title"
          />
          <Reveal>
            <ol className="max-w-3xl space-y-4">
              {nextSteps.map((step, index) => (
                <li key={step} className="flex gap-3 text-sm text-pretty text-muted-foreground">
                  <span className="font-mono text-xs text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </Reveal>
        </Container>
      </section>

      {/* 12. WHAT I LEARNED */}
      <section
        id="learnings"
        aria-labelledby="learnings-title"
        className="scroll-mt-20 py-20 md:py-28"
      >
        <Container>
          <SectionHeading
            index="12"
            label="what I learned"
            title="What I learned"
            titleId="learnings-title"
          />
          <div className="grid gap-8 border border-border bg-card p-6 sm:p-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <Reveal>
              <p className="max-w-3xl text-sm text-pretty text-muted-foreground sm:text-base">
                {learnings.paragraph}
              </p>
            </Reveal>
            <Reveal delay={80}>
              <div className="border border-border bg-background p-5 font-mono text-xs leading-relaxed">
                <p>
                  <span className="text-primary">$</span> next --step
                </p>
                <p className="mt-2 text-muted-foreground">Back to the projects page.</p>
                <div className="mt-5 flex flex-col gap-2">
                  <ButtonLink href="/#projects" size="sm" className="w-full justify-between">
                    Projects
                    <ArrowRight aria-hidden="true" />
                  </ButtonLink>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
