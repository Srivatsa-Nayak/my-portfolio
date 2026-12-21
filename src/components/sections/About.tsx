import { Paragraph } from "@/components/ui/Paragraph";

export default function About() {
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:gap-12">
      <div className="space-y-4">
        {/* The hero, results strip and project cards already cover years,
            metrics and test counts, so this section covers background and
            approach rather than repeating them. */}
        <Paragraph>
          I joined CloudFrame as an intern in February 2023, during the final
          semester of my B.E. in Information Science, and moved into a
          full-time Software Engineer role. Since then, my work has centered on
          modernizing decades-old mainframe workloads into resilient,
          cloud-native Java systems.
        </Paragraph>
        <Paragraph>
          I care about production readiness, whether at work on Kubernetes and
          OpenShift with Prometheus, Grafana, and Splunk, or in my side
          projects, which ship with automated test suites and CI/CD pipelines
          from day one.
        </Paragraph>
        <Paragraph>
          I&apos;m looking for a full-stack or backend role where I can build
          scalable Java/Spring Boot services and the web apps on top of them,
          and own the cloud infrastructure behind them.
        </Paragraph>
      </div>

      <section className="panel self-start" aria-label="Education">
        <p className="strip-label">Education</p>
        <h3 className="text-xl font-bold mt-1">B.E., Information Science</h3>
        <p className="font-medium mt-1">
          Sahyadri College of Engineering and Management
        </p>
        <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm num m-0">
          <dt className="text-ink-soft">Period</dt>
          <dd className="m-0">Aug 2019 – May 2023</dd>
          <dt className="text-ink-soft">CGPA</dt>
          <dd className="m-0">8.44 / 10</dd>
        </dl>
      </section>
    </div>
  );
}
