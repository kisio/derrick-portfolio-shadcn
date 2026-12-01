import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const projects = [
  { title: "Agentic AI Learning Platform", desc: "Interactive reading, contextual Q&A and personalized learning. RAG-based retrieval via document ingestion, embeddings and vector search over PostgreSQL; interactive avatar experiences; AWS containerized deployment.", tags: ["Next.js","FastAPI","RAG","PostgreSQL","AWS"] },
  { title: "Financial Disbursement Platform", desc: "High-throughput fintech serving a KES 300M+ portfolio with ~KES 8M daily disbursements. API rate limiting, resilient microservices, DigitalOcean, Odoo integrations, RBAC.", tags: ["Microservices","DigitalOcean","Odoo","Security"] },
  { title: "Enterprise Aviation Compliance Suite", desc: "Regulatory workflow modernization for aircraft certification across 3 Civil Aviation Authorities. .NET services, Angular, DevExpress/DevExtreme dashboards, Docker/Kubernetes.", tags: [".NET","Angular","Docker","Kubernetes"] },
];

const experience = [
  { when: "Aug 2026 – Present", role: "Lead Software Engineer", company: "CrosstiesAI", desc: "Agentic AI learning platform: interactive reading, contextual Q&A, personalized learning, RAG, Next.js/TypeScript, FastAPI, avatar/voice, AWS." },
  { when: "Jan 2026 – Jul 2026", role: "Senior Software Engineer", company: "Favitech Solutions", desc: "Fintech platform (KES 300M+ portfolio). API rate limiting, microservices, DigitalOcean, Odoo, security/RBAC." },
  { when: "Sep 2023 – Dec 2025", role: "Software Engineer", company: "Seabury Solutions (via Softclans)", desc: ".NET services, Docker/Kubernetes, aviation compliance workflows, 3 CAAs." },
  { when: "Jul 2023 – Dec 2025", role: "Software Engineer", company: "Softclans Technologies", desc: "Full-stack aviation compliance, .NET/Angular, DevExpress/DevExtreme reporting." },
  { when: "Nov 2020 – Mar 2022", role: "Full-Stack Developer (Freelance)", company: "Upwork", desc: "Custom web apps and workflow automation for international clients." },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-5xl px-6 py-12">
        <header className="flex items-center justify-between mb-16">
          <span className="font-bold text-lg">Derrick Kisio.</span>
          <nav className="flex gap-6 text-sm text-muted-foreground">
            <a href="#work" className="hover:text-foreground">Work</a>
            <a href="#experience" className="hover:text-foreground">Experience</a>
            <a href="#contact" className="hover:text-foreground">Contact</a>
          </nav>
        </header>

        <section className="mb-20">
          <h1 className="text-5xl font-bold tracking-tight mb-4">Building intelligent systems that ship.</h1>
          <p className="text-muted-foreground text-lg mb-6">Lead Software Engineer · AI Platforms & Full-Stack Systems · Nairobi, Kenya</p>
          <p className="max-w-2xl mb-6">5+ years designing enterprise software, cloud-native systems and AI-powered learning applications across Next.js, Python, .NET and Angular. I lead teams, architect RAG pipelines, and ship production platforms.</p>
          <div className="flex gap-3 mb-6">
            <Button><a href="mailto:derrickkisio@gmail.com">Hire me</a></Button>
            <Button variant="outline"><a href="https://github.com/kisio" target="_blank">GitHub</a></Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {["Agentic AI","RAG","Next.js","FastAPI",".NET","AWS","PostgreSQL","Docker/K8s"].map(t=><Badge key={t} variant="secondary">{t}</Badge>)}
          </div>
        </section>

        <Separator className="my-12" />

        <section id="work" className="mb-20">
          <h2 className="text-3xl font-bold mb-6">Selected Work</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {projects.map(p=>(
              <Card key={p.title}>
                <CardHeader><CardTitle>{p.title}</CardTitle></CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">{p.desc}</p>
                  <div className="flex flex-wrap gap-1">{p.tags.map(t=><Badge key={t} variant="outline">{t}</Badge>)}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <Separator className="my-12" />

        <section id="experience" className="mb-20">
          <h2 className="text-3xl font-bold mb-6">Experience</h2>
          <div className="space-y-4">
            {experience.map(e=>(
              <Card key={e.role+e.company}>
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-lg">{e.role} · {e.company}</CardTitle>
                    <span className="text-xs text-muted-foreground">{e.when}</span>
                  </div>
                </CardHeader>
                <CardContent><p className="text-sm text-muted-foreground">{e.desc}</p></CardContent>
              </Card>
            ))}
          </div>
        </section>

        <Separator className="my-12" />

        <section id="contact">
          <h2 className="text-3xl font-bold mb-4">Let's build something</h2>
          <p className="text-muted-foreground mb-6">Open to lead engineering roles, AI platform work and consulting.</p>
          <div className="flex flex-wrap gap-3">
            <Button><a href="mailto:derrickkisio@gmail.com">Email</a></Button>
            <Button variant="outline"><a href="https://github.com/kisio" target="_blank">GitHub</a></Button>
            <Button variant="outline"><a href="https://www.linkedin.com/in/derrick-selempo-kisio" target="_blank">LinkedIn</a></Button>
            <Button variant="outline"><a href="https://kisio.github.io/derrick-portfolio/" target="_blank">Live Site</a></Button>
          </div>
        </section>
      </div>
    </main>
  );
}
