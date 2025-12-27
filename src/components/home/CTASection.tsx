import { Button } from "@/components/ui/button";
import { ArrowRight, Mail } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="relative rounded-3xl gradient-hero overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-20 -right-20 w-60 h-60 bg-accent/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-primary-foreground/5 rounded-full blur-3xl" />
          </div>

          <div className="relative px-6 py-16 lg:px-16 lg:py-24">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-3xl lg:text-4xl font-heading font-bold text-primary-foreground mb-4">
                Join Our Growing Community
              </h2>
              <p className="text-lg text-primary-foreground/70 mb-8">
                Stay connected with the Israeli-Jewish ecosystem. Get weekly updates on jobs, 
                events, and opportunities delivered to your inbox.
              </p>

              {/* Newsletter Form */}
              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <div className="relative flex-grow">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full h-12 pl-12 pr-4 rounded-xl bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:border-accent transition-colors"
                  />
                </div>
                <Button variant="hero" size="lg" className="shrink-0">
                  Subscribe
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>

              <p className="mt-4 text-sm text-primary-foreground/50">
                Join 5,000+ professionals. No spam, unsubscribe anytime.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
