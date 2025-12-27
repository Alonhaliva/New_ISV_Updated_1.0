import { Button } from "@/components/ui/button";
import { ArrowRight, MapPin, Clock, DollarSign, Bookmark } from "lucide-react";
import { Link } from "react-router-dom";

const jobs = [
  {
    id: 1,
    title: "Senior Software Engineer",
    company: "Wiz",
    companyLogo: "W",
    location: "San Francisco, CA",
    type: "Full-time",
    salary: "$180k - $250k",
    posted: "2 days ago",
    tags: ["Python", "AWS", "Kubernetes"],
  },
  {
    id: 2,
    title: "Product Manager",
    company: "monday.com",
    companyLogo: "M",
    location: "San Francisco, CA",
    type: "Full-time",
    salary: "$150k - $200k",
    posted: "3 days ago",
    tags: ["B2B SaaS", "Agile", "Roadmapping"],
  },
  {
    id: 3,
    title: "VP of Engineering",
    company: "SentinelOne",
    companyLogo: "S",
    location: "Mountain View, CA",
    type: "Full-time",
    salary: "$300k - $400k",
    posted: "1 week ago",
    tags: ["Leadership", "Security", "Scale"],
  },
  {
    id: 4,
    title: "Full Stack Developer",
    company: "Fiverr",
    companyLogo: "F",
    location: "Mountain View, CA",
    type: "Full-time",
    salary: "$140k - $190k",
    posted: "4 days ago",
    tags: ["React", "Node.js", "TypeScript"],
  },
];

export function LatestJobs() {
  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-accent font-semibold text-sm uppercase tracking-wider mb-2 block">
              Opportunities
            </span>
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-3">
              Latest Job Openings
            </h2>
            <p className="text-muted-foreground max-w-xl">
              Find your next role at top Israeli-connected companies in Silicon Valley.
            </p>
          </div>
          <Link to="/jobs">
            <Button variant="outline" className="gap-2">
              View All Jobs
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        {/* Jobs List */}
        <div className="space-y-4">
          {jobs.map((job, index) => (
            <article
              key={job.id}
              className="group relative bg-card rounded-2xl border border-border p-6 hover:shadow-elegant transition-all duration-300 hover:border-accent/30 animate-fade-up opacity-0"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-6">
                {/* Company Logo */}
                <div className="w-14 h-14 rounded-xl bg-primary flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300">
                  <span className="text-primary-foreground font-heading font-bold text-xl">
                    {job.companyLogo}
                  </span>
                </div>

                {/* Job Info */}
                <div className="flex-grow">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                    <h3 className="text-lg font-heading font-bold text-foreground group-hover:text-accent transition-colors">
                      {job.title}
                    </h3>
                    <button className="text-muted-foreground hover:text-accent transition-colors p-1">
                      <Bookmark className="w-5 h-5" />
                    </button>
                  </div>
                  <p className="text-accent font-medium mb-3">{job.company}</p>

                  <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {job.type}
                    </span>
                    <span className="flex items-center gap-1">
                      <DollarSign className="w-4 h-4" />
                      {job.salary}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {job.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs font-medium bg-secondary text-secondary-foreground rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Posted time & Apply */}
                <div className="flex lg:flex-col items-center lg:items-end gap-4 lg:gap-3 shrink-0">
                  <span className="text-sm text-muted-foreground">{job.posted}</span>
                  <Button variant="accent" size="sm">
                    Apply Now
                  </Button>
                </div>
              </div>

              {/* Hover overlay link */}
              <Link
                to={`/jobs/${job.id}`}
                className="absolute inset-0 rounded-2xl"
                aria-label={`View ${job.title} at ${job.company}`}
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
