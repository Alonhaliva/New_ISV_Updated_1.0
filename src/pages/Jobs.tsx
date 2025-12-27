import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Search, Filter, MapPin, Clock, DollarSign, Bookmark } from "lucide-react";

const allJobs = [
  { id: 1, title: "Senior Software Engineer", company: "Wiz", logo: "W", location: "San Francisco, CA", type: "Full-time", salary: "$180k - $250k", posted: "2 days ago", tags: ["Python", "AWS", "Kubernetes"] },
  { id: 2, title: "Product Manager", company: "monday.com", logo: "M", location: "San Francisco, CA", type: "Full-time", salary: "$150k - $200k", posted: "3 days ago", tags: ["B2B SaaS", "Agile"] },
  { id: 3, title: "VP of Engineering", company: "SentinelOne", logo: "S", location: "Mountain View, CA", type: "Full-time", salary: "$300k - $400k", posted: "1 week ago", tags: ["Leadership", "Security"] },
  { id: 4, title: "Full Stack Developer", company: "Fiverr", logo: "F", location: "Mountain View, CA", type: "Full-time", salary: "$140k - $190k", posted: "4 days ago", tags: ["React", "Node.js"] },
  { id: 5, title: "Data Scientist", company: "JFrog", logo: "J", location: "Sunnyvale, CA", type: "Full-time", salary: "$160k - $220k", posted: "5 days ago", tags: ["Python", "ML"] },
  { id: 6, title: "DevOps Engineer", company: "Aqua Security", logo: "A", location: "San Jose, CA", type: "Full-time", salary: "$150k - $200k", posted: "1 week ago", tags: ["Docker", "K8s"] },
];

const Jobs = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 lg:pt-28 pb-20">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Page Header */}
          <div className="mb-12">
            <h1 className="text-4xl lg:text-5xl font-heading font-bold text-foreground mb-4">
              Job Openings
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Find your next opportunity at leading Israeli-connected companies in Silicon Valley.
            </p>
          </div>

          {/* Search & Filters */}
          <div className="flex flex-col lg:flex-row gap-4 mb-10">
            <div className="relative flex-grow">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search jobs by title, company, or skill..."
                className="w-full h-12 pl-12 pr-4 rounded-xl bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent transition-colors"
              />
            </div>
            <Button variant="outline" className="gap-2 h-12">
              <Filter className="w-4 h-4" />
              Filters
            </Button>
          </div>

          {/* Jobs List */}
          <div className="space-y-4">
            {allJobs.map((job, index) => (
              <article
                key={job.id}
                className="group bg-card rounded-2xl border border-border p-6 hover:shadow-elegant transition-all duration-300 hover:border-accent/30 animate-fade-up opacity-0"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-6">
                  <div className="w-14 h-14 rounded-xl bg-primary flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300">
                    <span className="text-primary-foreground font-heading font-bold text-xl">{job.logo}</span>
                  </div>
                  <div className="flex-grow">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                      <h3 className="text-lg font-heading font-bold text-foreground group-hover:text-accent transition-colors">{job.title}</h3>
                      <button className="text-muted-foreground hover:text-accent transition-colors p-1">
                        <Bookmark className="w-5 h-5" />
                      </button>
                    </div>
                    <p className="text-accent font-medium mb-3">{job.company}</p>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
                      <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{job.location}</span>
                      <span className="flex items-center gap-1"><Clock className="w-4 h-4" />{job.type}</span>
                      <span className="flex items-center gap-1"><DollarSign className="w-4 h-4" />{job.salary}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {job.tags.map((tag) => (
                        <span key={tag} className="px-3 py-1 text-xs font-medium bg-secondary text-secondary-foreground rounded-full">{tag}</span>
                      ))}
                    </div>
                  </div>
                  <div className="flex lg:flex-col items-center lg:items-end gap-4 lg:gap-3 shrink-0">
                    <span className="text-sm text-muted-foreground">{job.posted}</span>
                    <Button variant="accent" size="sm">Apply Now</Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Jobs;
