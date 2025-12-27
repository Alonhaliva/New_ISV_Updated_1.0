import { Button } from "@/components/ui/button";
import { ArrowRight, Building2, Briefcase, Calendar, Users } from "lucide-react";

const stats = [
  { icon: Building2, value: "500+", label: "Companies" },
  { icon: Briefcase, value: "1,200+", label: "Jobs" },
  { icon: Calendar, value: "50+", label: "Events/Year" },
  { icon: Users, value: "10K+", label: "Members" },
];

export function HeroSection() {
  return (
    <section className="relative min-h-screen gradient-hero overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-pulse-soft" />
        <div className="absolute top-1/2 -left-20 w-60 h-60 bg-accent/5 rounded-full blur-3xl animate-pulse-soft" style={{ animationDelay: "1s" }} />
        <div className="absolute bottom-20 right-1/4 w-40 h-40 bg-primary-foreground/5 rounded-full blur-2xl animate-float" />
      </div>

      <div className="relative container mx-auto px-4 lg:px-8 pt-32 lg:pt-40 pb-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/10 border border-primary-foreground/20 mb-8 animate-fade-up opacity-0" style={{ animationDelay: "0.1s" }}>
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-primary-foreground/80 text-sm font-medium">
              The Israeli-Jewish Hub in Silicon Valley
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-heading font-bold text-primary-foreground leading-tight mb-6 animate-fade-up opacity-0" style={{ animationDelay: "0.2s" }}>
            Connect. Build.{" "}
            <span className="text-gradient">Succeed.</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-primary-foreground/70 max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-up opacity-0" style={{ animationDelay: "0.3s" }}>
            Your single source of truth for the Israeli ecosystem in Silicon Valley. 
            Find companies, discover opportunities, and connect with your community.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fade-up opacity-0" style={{ animationDelay: "0.4s" }}>
            <Button variant="hero" size="xl" className="w-full sm:w-auto">
              Explore Companies
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button variant="heroOutline" size="xl" className="w-full sm:w-auto">
              Browse Jobs
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8 animate-fade-up opacity-0" style={{ animationDelay: "0.5s" }}>
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="p-4 lg:p-6 rounded-2xl bg-primary-foreground/5 border border-primary-foreground/10 backdrop-blur-sm hover:bg-primary-foreground/10 transition-colors duration-300"
              >
                <stat.icon className="w-6 h-6 text-accent mb-3 mx-auto" />
                <div className="text-2xl lg:text-3xl font-heading font-bold text-primary-foreground mb-1">
                  {stat.value}
                </div>
                <div className="text-primary-foreground/60 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
