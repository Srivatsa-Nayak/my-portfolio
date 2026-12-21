import cloudframeLogo from "../../public/images/companies/cloudframe.png";

export const timeline = [
  {
    company: "CloudFrame Inc.",
    logo: cloudframeLogo,
    title: "Software Engineer",
    date: "Jul 2023 – Present",
    current: true,
    location: "Bangalore, India",
    // Key tech for the role, shown as tags under its bullets.
    stack: ["Java", "Spring Boot", "Spring Batch", "Kubernetes", "Splunk", "Prometheus / Grafana", "Maven"],
    summary:
      "CloudFrame builds tooling that modernizes mainframe COBOL applications into Java. As a Software Engineer, I design and build the Java/Spring Boot services behind that work — improving performance on large mainframe data sets, automating migrations, and deploying and monitoring applications on Kubernetes.",
    // Titles are topics; each description leads with what was done and ends
    // with the result. The first three are the hero results strip's
    // (sections/ImpactStrip.tsx) technical details.
    responsibilities: [
      {
        title: "Mainframe file comparison at scale",
        description:
          "Built an EBCDIC file comparison utility from scratch that pages through multi-gigabyte files instead of loading them whole: 95% less memory, and comparisons that timed out now complete.",
      },
      {
        title: "Multi-threaded VSAM processing",
        description:
          "Re-architected VSAM-based applications from single- to multi-threaded so independent requests run in parallel: 35% more throughput.",
      },
      {
        title: "Automated Spring Batch migration",
        description:
          "Designed a Spring Boot utility that migrates Spring Batch jobs to microservices, applied to 10+ jobs: 60% less manual migration effort and shorter release cycles.",
      },
      {
        title: "Kubernetes deployment and observability",
        description:
          "Containerized a CICS-based Spring application and deployed it on Kubernetes, with Splunk for centralized logging and Prometheus/Grafana dashboards for metrics, cutting the time to track down a production issue from hours to minutes and enabling proactive incident detection.",
      },
      {
        title: "Self-service sandbox platform",
        description:
          "Architected a WordPress sandbox application backed by REST APIs that gives new customers secure, self-service access to product environments, so they can try the product on their own from day one.",
      },
      {
        title: "Build-time record lengths",
        description:
          "Researched and built a utility that converts serialized DTOs into compile-time DTOs, along with a Maven POM property that recalculates record lengths at build time whenever fields change — removing a manual step from every record-layout change.",
      },
    ],
  },
  {
    company: "CloudFrame Inc.",
    logo: cloudframeLogo,
    title: "Software Engineer Intern",
    date: "Feb 2023 – Jun 2023",
    current: false,
    location: "Bangalore, India",
    stack: ["Java", "Spring Boot", "React"],
    summary:
      "Joined CloudFrame's engineering team as an intern, building backend services and internal tools that help developers work faster.",
    responsibilities: [
      {
        title: "Internal tooling services",
        description:
          "Developed and maintained Java/Spring Boot backend services that automate internal tooling and support developer productivity workflows.",
      },
      {
        title: "Code analysis tool",
        description:
          "Built a full-stack text manipulation tool (React + Spring Boot) that automates parts of code analysis. Issues it finds are fixed automatically instead of by hand, saving about half a day on every analysis.",
      },
    ],
  },
];
