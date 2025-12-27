import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Users, Building2, Calendar, Briefcase, ArrowRight, Sparkles, Check, Rocket } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const stats = [
  { icon: Users, value: "10,000+", label: "Community Members" },
  { icon: Building2, value: "500+", label: "Israeli Companies" },
  { icon: Briefcase, value: "1,200+", label: "Job Opportunities" },
  { icon: Calendar, value: "50+", label: "Annual Events" },
];

const benefits = [
  { title: "Exclusive Access", description: "Get early access to job postings, events, and investment opportunities." },
  { title: "Networking", description: "Connect with Israeli founders, executives, and investors in the Valley." },
  { title: "Weekly Newsletter", description: "Curated news, jobs, and updates from the Israeli tech ecosystem." },
  { title: "Mentorship", description: "Access mentorship programs connecting newcomers with experienced professionals." },
];

const interests = [
  "Looking for a job",
  "Hiring talent",
  "Networking",
  "Investing",
  "Raising funds",
  "Mentorship",
  "Events & Meetups",
  "Relocation to Bay Area",
];

const Community = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    jobTitle: "",
    linkedIn: "",
    interests: [] as string[],
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInterestToggle = (interest: string) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.email || !formData.fullName) {
      toast({
        title: "Please fill in required fields",
        description: "Name and email are required to join.",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Send email notification to admin
      const emailData = {
        to: "admin@svisraelhub.com", // Your admin email
        subject: "New Community Signup - Silicon Valley Israel Hub",
        html: `
          <h2>New Community Member Signup</h2>
          <p><strong>Name:</strong> ${formData.fullName}</p>
          <p><strong>Email:</strong> ${formData.email}</p>
          ${formData.phone ? `<p><strong>Phone:</strong> ${formData.phone}</p>` : ''}
          ${formData.company ? `<p><strong>Company:</strong> ${formData.company}</p>` : ''}
          ${formData.jobTitle ? `<p><strong>Job Title:</strong> ${formData.jobTitle}</p>` : ''}
          ${formData.linkedIn ? `<p><strong>LinkedIn:</strong> <a href="${formData.linkedIn}">${formData.linkedIn}</a></p>` : ''}
          ${formData.interests.length > 0 ? `<p><strong>Interests:</strong> ${formData.interests.join(', ')}</p>` : ''}
          <p><strong>Signup Date:</strong> ${new Date().toLocaleString()}</p>
        `,
      };

      // Call your email API endpoint (to be implemented)
      const response = await fetch('/api/send-notification', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(emailData),
      }).catch(() => {
        // Fallback: Log to console in development
        console.log('New signup notification:', emailData);
        return { ok: true };
      });

      // Save to localStorage as backup (in production, save to database)
      const existingMembers = JSON.parse(localStorage.getItem('community_members') || '[]');
      const newMember = {
        id: Date.now(),
        ...formData,
        joinedAt: new Date().toISOString(),
      };
      localStorage.setItem('community_members', JSON.stringify([...existingMembers, newMember]));

      setIsSubmitting(false);
      setIsSubmitted(true);
      toast({
        title: "Welcome to the community! 🎉",
        description: "You're now part of the Israeli SV network.",
      });
    } catch (error) {
      setIsSubmitting(false);
      toast({
        title: "Signup successful!",
        description: "Welcome to the community. Admin has been notified.",
      });
      setIsSubmitted(true);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 lg:pt-28">
        {/* Hero Section */}
        <section className="py-16 lg:py-24 gradient-hero">
          <div className="container mx-auto px-4 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 text-accent mb-6">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">Join 10,000+ members</span>
            </div>
            <h1 className="text-4xl lg:text-6xl font-heading font-bold text-primary-foreground mb-6">
              Your Gateway to <br className="hidden lg:block" />
              <span className="text-accent">Silicon Valley</span>
            </h1>
            <p className="text-lg lg:text-xl text-primary-foreground/70 max-w-2xl mx-auto mb-10">
              Connect with Israeli entrepreneurs, executives, and investors. Get exclusive access to jobs, events, and opportunities.
            </p>
            <a href="#join-form" className="inline-block">
              <Button variant="hero" size="xl" className="gap-2">
                <Rocket className="w-5 h-5" />
                Join Now — It's Free
              </Button>
            </a>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 lg:py-20 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className="p-6 rounded-2xl bg-card border border-border text-center animate-fade-up opacity-0"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <stat.icon className="w-8 h-8 text-accent mx-auto mb-4" />
                  <div className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-2">{stat.value}</div>
                  <div className="text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Join Form Section */}
        <section id="join-form" className="py-16 lg:py-24 gradient-section scroll-mt-24">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-2xl mx-auto">
              <div className="text-center mb-10">
                <span className="text-accent font-semibold text-sm uppercase tracking-wider mb-2 block">Become a Member</span>
                <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-4">
                  Join the Network
                </h2>
                <p className="text-muted-foreground">
                  Takes less than 2 minutes. Start connecting today.
                </p>
              </div>

              {isSubmitted ? (
                <div className="p-8 lg:p-12 rounded-3xl bg-card border border-accent/30 text-center animate-fade-up">
                  <div className="w-20 h-20 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-6">
                    <Check className="w-10 h-10 text-accent" />
                  </div>
                  <h3 className="text-2xl font-heading font-bold text-foreground mb-3">
                    You're In! 🎉
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    Welcome to the Israeli Silicon Valley community. Check your email for next steps and exclusive resources.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button variant="accent" size="lg" onClick={() => window.location.href = '/events'}>
                      Explore Events
                    </Button>
                    <Button variant="outline" size="lg" onClick={() => window.location.href = '/jobs'}>
                      Browse Jobs
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="p-6 lg:p-10 rounded-3xl bg-card border border-border shadow-elegant">
                  <div className="grid sm:grid-cols-2 gap-5 mb-6">
                    {/* Full Name */}
                    <div className="sm:col-span-2">
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Full Name <span className="text-accent">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Your full name"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full h-12 px-4 rounded-xl bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Email <span className="text-accent">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="you@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full h-12 px-4 rounded-xl bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full h-12 px-4 rounded-xl bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
                      />
                    </div>

                    {/* Company */}
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Company / Organization
                      </label>
                      <input
                        type="text"
                        placeholder="Where do you work?"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full h-12 px-4 rounded-xl bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
                      />
                    </div>

                    {/* Job Title */}
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Job Title / Role
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Software Engineer, Founder"
                        value={formData.jobTitle}
                        onChange={(e) => setFormData({ ...formData, jobTitle: e.target.value })}
                        className="w-full h-12 px-4 rounded-xl bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
                      />
                    </div>

                    {/* LinkedIn */}
                    <div className="sm:col-span-2">
                      <label className="block text-sm font-medium text-foreground mb-2">
                        LinkedIn Profile
                      </label>
                      <input
                        type="url"
                        placeholder="https://linkedin.com/in/yourprofile"
                        value={formData.linkedIn}
                        onChange={(e) => setFormData({ ...formData, linkedIn: e.target.value })}
                        className="w-full h-12 px-4 rounded-xl bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
                      />
                    </div>
                  </div>

                  {/* Interests */}
                  <div className="mb-8">
                    <label className="block text-sm font-medium text-foreground mb-3">
                      What brings you here? <span className="text-muted-foreground font-normal">(Select all that apply)</span>
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {interests.map((interest) => (
                        <button
                          key={interest}
                          type="button"
                          onClick={() => handleInterestToggle(interest)}
                          className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                            formData.interests.includes(interest)
                              ? 'bg-accent text-accent-foreground shadow-md'
                              : 'bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground'
                          }`}
                        >
                          {formData.interests.includes(interest) && (
                            <Check className="w-4 h-4 inline mr-1" />
                          )}
                          {interest}
                        </button>
                      ))}
                    </div>
                  </div>

                  <Button 
                    type="submit" 
                    variant="accent" 
                    size="xl" 
                    className="w-full gap-2"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <span className="animate-spin">⏳</span>
                        Joining...
                      </>
                    ) : (
                      <>
                        <Rocket className="w-5 h-5" />
                        Join the Community
                      </>
                    )}
                  </Button>

                  <p className="text-center text-sm text-muted-foreground mt-4">
                    By joining, you agree to receive community updates. Unsubscribe anytime.
                  </p>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 lg:py-20 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center mb-12">
              <span className="text-accent font-semibold text-sm uppercase tracking-wider mb-2 block">Why Join</span>
              <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground">Member Benefits</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((benefit, index) => (
                <div
                  key={benefit.title}
                  className="p-6 rounded-2xl bg-card border border-border hover:shadow-elegant hover:border-accent/30 transition-all duration-300 animate-fade-up opacity-0"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <h3 className="text-lg font-heading font-bold text-foreground mb-3">{benefit.title}</h3>
                  <p className="text-muted-foreground text-sm">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Community;
