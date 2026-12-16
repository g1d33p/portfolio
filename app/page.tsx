import { name, origin, pageMeta } from "../lib/seo";
import portrait from "../public/headshot.png";
import Image from "next/image";
import { getAllProjects } from "../lib/projects";

export const metadata = pageMeta(
  "/", name + " | AI Technical Program Manager, PMP",
  "Dallas-based technical program manager leading AI and data projects on AWS. Explore Jeevan’s work in LLM evaluation, workflow automation and AI product delivery."
);

const profile = {
  "@context": "https://schema.org", "@type": "ProfilePage", url: origin + "/",
  mainEntity: {
    "@type": "Person", name, alternateName: "Jeevan Deep", url: origin + "/",
    image: origin + "/headshot.png", jobTitle: "Technical Program Manager",
    alumniOf: { "@type": "CollegeOrUniversity", name: "University of North Texas" },
    sameAs: ["https://www.linkedin.com/in/jeevandeepb/", "https://github.com/g1d33p"],
    knowsAbout: ["AI program management", "LLM evaluation", "Business analytics", "AWS"]
  }
};

export default function HomePage() {
  const projects = getAllProjects();
  const flagship = projects.find((p) => p.flagship);
  const spotlight = projects.find(p => p.spotlight);
  const others = projects.filter(p => !p.flagship && !p.spotlight);
  return (
    <main className="min-h-screen overflow-x-clip bg-[#0B0F14] text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profile) }} />
{/* HERO SECTION */}
<section className="mx-auto max-w-6xl px-6 py-10">
  <div className="grid gap-10 md:grid-cols-2 md:items-start">
    {/* LEFT: Copy */}
    <div>
      
      <p className="text-sm tracking-wide text-cyan-200">Dallas, TX · PMP® · MS in Business Analytics</p>
      <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
        Jeevan Deep Borugadda
        <span className="mt-4 block text-2xl font-medium tracking-normal text-white/80 sm:text-3xl">AI Technical Program Manager</span>
      </h1>
      <p className="mt-6 max-w-xl text-base leading-7 text-white/75">
        At Saayam For All, I coordinate 35+ project managers and 500+ contributors building an AI and data platform on AWS. I help teams decide what to build first, when data is ready for training, and what needs to change before release.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href="/projects"
          className="rounded-2xl bg-white px-5 py-3 text-[15px] font-medium text-black hover:opacity-90"
        >
          View Work
        </a>
        <a
          href="/resume.pdf"
          className="rounded-2xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-medium text-white hover:bg-white/10"
        >
          View Resume
        </a>
      </div>



    </div>

    {/* RIGHT: Floating Portrait */}
    <div className="relative">
      {/* Soft glow behind you (true circle, no panel edges) */}
<div
  className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl opacity-40"
  style={{
    background:
      "radial-gradient(circle at 51% 60%, rgba(34,211,238,0.35), rgba(99,102,241,0.22), rgba(11,15,20,0) 40%)",
  }}
/>

      <div className="relative mx-auto max-w-[450px]">
        <div className="portrait-wrap">
          <Image src={portrait} sizes="(max-width: 500px) 90vw, 450px" preload alt={name} className="portrait-layer" />
<Image src={portrait} sizes="(max-width: 500px) 90vw, 450px" alt="" aria-hidden="true" className="portrait-layer portrait-layer--blur" />


          <div className="portrait-fade" />
        </div>


      </div>
    </div>
  </div>
</section>

              
      <section id="experience" className="mx-auto max-w-6xl scroll-mt-32 px-6 pb-16">
        <h2 className="text-2xl font-semibold">Program and product experience</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          <LeadershipCard title="Saayam For All" description="Since March 2026, I’ve managed dependencies across data, engineering and AI teams using Amazon EKS and SageMaker. A 33-point audit helped me standardize how teams report risks and track corrective actions." />
          <LeadershipCard title="Paisa Agent" description="As product manager since July 2026, I’ve mapped customer journeys for a mobile finance app, defined first-release requirements and worked with engineers to assess cost, feasibility and timing." />
          <LeadershipCard title="TCS and Wipro" description="At TCS, I coordinated Microsoft 365 operations across 58 KPMG member firms. At Wipro, I managed sprint commitments for a 12-person team supporting Instagram and Meta Workplace." />
        </div>
      </section>
      {/* FLAGSHIP PROJECT */}
<section className="mx-auto max-w-6xl px-6 pb-20 -mt-10 md:-mt-10">
  {flagship ? (
    <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-8">
      <div className="text-xs font-medium tracking-wide text-white/60">
        AI evaluation
      </div>

      <h2 className="mt-3 text-2xl font-semibold">{flagship.title}</h2>

      <p className="mt-4 max-w-2xl text-white/70">{flagship.subtitle}</p>

      <div className="mt-6 flex flex-wrap gap-3 text-sm">
        {flagship.tags.slice(0, 3).map((t) => (
          <span key={t} className="rounded-full border border-white/20 px-3 py-1">
            {t}
          </span>
        ))}
      </div>

      <a
        href={`/projects/${flagship.slug}`}
        className="mt-6 inline-block rounded-2xl bg-white px-5 py-3 font-medium text-black hover:opacity-90"
      >
        View Case Study →
      </a>
    </div>
  ) : null}
</section>

{/* SPOTLIGHT PROJECT */}
<section className="mx-auto max-w-6xl px-6 pb-20">
  {spotlight ? (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
      <div className="text-xs font-medium tracking-wide text-white/60">
        Retrieval and citations
      </div>

      <h2 className="mt-3 text-2xl font-semibold">{spotlight.title}</h2>
      <p className="mt-4 max-w-2xl text-white/70">{spotlight.subtitle}</p>

      <div className="mt-6 flex flex-wrap gap-3 text-sm">
        {spotlight.tags.slice(0, 3).map((t) => (
          <span key={t} className="rounded-full border border-white/20 px-3 py-1">
            {t}
          </span>
        ))}
      </div>

      <a
        href={`/projects/${spotlight.slug}`}
        className="mt-6 inline-block rounded-2xl border border-white/20 bg-white/5 px-5 py-3 font-medium text-white hover:bg-white/10"
      >
        View Case Study →
      </a>
    </div>
  ) : null}
</section>


      {/* OTHER WORK */}
<section className="mx-auto max-w-6xl px-6 pb-20">
  <div className="flex items-end justify-between gap-4">
    <div>
      <h2 className="text-2xl font-semibold">More AI and analytics projects</h2>
      <p className="mt-2 text-white/70">
        Explore how I tested AI workflows and used predictive models to prioritize customer outreach.
      </p>
    </div>
    <a href="/projects" className="text-sm text-white/70 hover:text-white">
      View all →
    </a>
  </div>

  <div className="mt-8 grid gap-6 md:grid-cols-3">
    {others.slice(0, 3).map((p) => (
      <ProjectCard
        key={p.slug}
        title={p.title}
        tag={p.featuredTag ?? `${p.type} • ${p.year}`}
        outcome={p.featuredOutcome ?? p.subtitle}
        href={`/projects/${p.slug}`}
      />
    ))}
  </div>
</section>


      <section className="mx-auto max-w-6xl px-6 pb-16">
        <h2 className="text-2xl font-semibold">Education and credentials</h2>
        <p className="mt-3 leading-7 text-white/75">MS in Business Analytics, University of North Texas (2025) · Project Management Professional (PMP®), PMI</p>
        <p className="mt-2 text-white/70">Additional training in AI security and governance, and building generative AI applications with Google Cloud Vertex AI.</p>
      </section>

      {/* CONTACT */}
<section id="contact" className="mx-auto max-w-6xl px-6 pb-24">
  <div className="rounded-3xl border border-white/10 bg-white/5 p-10">
    <h2 className="text-2xl font-semibold">Contact</h2>
    <p className="mt-2 text-white/60">
  I’m based in Dallas and open to technical program management, AI product management and business analytics roles.
</p>

    {/* Contact details */}
    <div className="mt-6 flex flex-col text-white/70">
      <a
        href="mailto:deep.jeevan21@gmail.com"
        className="hover:text-white transition"
      >
        deep.jeevan21@gmail.com
      </a>

      <a
        href="tel:+19408438446"
        className="mt-1 hover:text-white transition"
      >
        +1 (940) 843-8446
      </a>
    </div>

    {/* Buttons */}
    <div className="mt-6 flex flex-wrap gap-3">
      <a
        href="https://www.linkedin.com/in/jeevandeepb"
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-2xl border border-white/20 px-5 py-3 text-sm font-medium text-white hover:bg-white/10"
      >
        LinkedIn
      </a>

      <a
        href="https://github.com/g1d33p"
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-2xl border border-white/20 px-5 py-3 text-sm font-medium text-white hover:bg-white/10"
      >
        GitHub
      </a>
    </div>
  </div>
</section>

    </main>
  );
}

// Cards
function ProjectCard(props: {
  title: string;
  tag: string;
  outcome: string;
  href: string;
}) {
  return (
    <a
      href={props.href}
      className="premium-card group block rounded-3xl border border-white/10 bg-white/5 p-6 hover:bg-white/10"
    >
      <div className="text-xs font-medium tracking-wide text-white/60">
        {props.tag}
      </div>
      <h3 className="mt-3 text-lg font-semibold">{props.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-white/70">
        {props.outcome}
      </p>

      <div className="mt-6 text-sm font-medium text-white/80">
        Read case study{" "}
        <span className="inline-block transition group-hover:translate-x-1">
          →
        </span>
      </div>
    </a>
  );
}

function LeadershipCard(props: { title: string; description: string }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
      <h3 className="text-lg font-semibold">{props.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-white/70">
        {props.description}
      </p>
    </div>
  );
}

function Metric(props: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="text-xs text-white/60">{props.label}</div>
      <div className="mt-1 text-sm font-medium text-white/85">{props.value}</div>
    </div>
  );
}