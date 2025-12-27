import { Button } from "@/components/ui/button";
import { ArrowRight, MapPin, Users, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

const companies = [
  {
    id: 1,
    name: "Wiz",
    industry: "Cybersecurity",
    location: "San Francisco, CA",
    employees: "1000+",
    israeliConnection: "Founded by Israeli entrepreneurs",
    logo: "W",
    featured: true,
  },
  {
    id: 2,
    name: "monday.com",
    industry: "Work Management",
    location: "San Francisco, CA",
    employees: "1500+",
    israeliConnection: "Israeli HQ, Global Operations",
    logo: "M",
    featured: true,
  },
  {
    id: 3,
    name: "Fiverr",
    industry: "Freelance Marketplace",
    location: "Mountain View, CA",
    employees: "800+",
    israeliConnection: "Israeli Founded",
    logo: "F",
    featured: false,
  },
  {
    id: 4,
    name: "JFrog",
    industry: "DevOps",
    location: "Sunnyvale, CA",
    employees: "1200+",
    israeliConnection: "Israeli Leadership",
    logo: "J",
    featured: false,
  },
  {
    id: 5,
    name: "SentinelOne",
    industry: "Cybersecurity",
    location: "Mountain View, CA",
    employees: "2000+",
    israeliConnection: "Israeli Founded",
    logo: "S",
    featured: true,
  },
  {
    id: 6,
    name: "Rapyd",
    industry: "Fintech",
    location: "San Francisco, CA",
    employees: "500+",
    israeliConnection: "Israeli Founders",
    logo: "R",
    featured: false,
  },
];

export function FeaturedCompanies() {
  return (
    <section className="py-20 lg:py-28 gradient-section">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-accent font-semibold text-sm uppercase tracking-wider mb-2 block">
              Ecosystem
            </span>
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-3">
              Featured Companies
            </h2>
            <p className="text-muted-foreground max-w-xl">
              Discover Israeli-founded and Israeli-led companies making an impact in Silicon Valley.
            </p>
          </div>
          <Link to="/companies">
            <Button variant="outline" className="gap-2">
              View All Companies
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        {/* Companies Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {companies.map((company, index) => (
            <article
              key={company.id}
              className="group relative bg-card rounded-2xl border border-border p-6 hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 animate-fade-up opacity-0"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {company.featured && (
                <span className="absolute top-4 right-4 px-2 py-1 text-xs font-medium bg-accent/10 text-accent rounded-full">
                  Featured
                </span>
              )}
              
              {/* Company Logo */}
              <div className="w-14 h-14 rounded-xl bg-primary flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-300">
                <span className="text-primary-foreground font-heading font-bold text-xl">
                  {company.logo}
                </span>
              </div>

              {/* Company Info */}
              <h3 className="text-xl font-heading font-bold text-foreground mb-2 group-hover:text-accent transition-colors">
                {company.name}
              </h3>
              <p className="text-accent font-medium text-sm mb-3">{company.industry}</p>

              <div className="flex flex-col gap-2 mb-4">
                <div className="flex items-center gap-2 text-muted-foreground text-sm">
                  <MapPin className="w-4 h-4" />
                  {company.location}
                </div>
                <div className="flex items-center gap-2 text-muted-foreground text-sm">
                  <Users className="w-4 h-4" />
                  {company.employees} employees
                </div>
              </div>

              <div className="pt-4 border-t border-border">
                <p className="text-sm text-muted-foreground">{company.israeliConnection}</p>
              </div>

              {/* Hover overlay link */}
              <Link
                to={`/companies/${company.id}`}
                className="absolute inset-0 rounded-2xl"
                aria-label={`View ${company.name} details`}
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
