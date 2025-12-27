import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Search, Filter, Calendar, MapPin, Users, Clock } from "lucide-react";

const allEvents = [
  { id: 1, title: "Israeli Tech Founders Meetup", date: "Jan 15, 2025", time: "6:00 PM PST", location: "San Francisco, CA", venue: "WeWork, Mission Street", attendees: 120, type: "Networking" },
  { id: 2, title: "Cybersecurity Innovation Summit", date: "Jan 22, 2025", time: "9:00 AM PST", location: "Palo Alto, CA", venue: "Stanford University", attendees: 250, type: "Conference" },
  { id: 3, title: "VC Office Hours: Israeli Startups", date: "Feb 5, 2025", time: "2:00 PM PST", location: "Virtual", venue: "Zoom", attendees: 80, type: "Workshop" },
  { id: 4, title: "AI & Machine Learning Happy Hour", date: "Feb 12, 2025", time: "5:30 PM PST", location: "San Jose, CA", venue: "The Tech Museum", attendees: 95, type: "Networking" },
  { id: 5, title: "Israeli Founders Pitch Night", date: "Feb 20, 2025", time: "6:00 PM PST", location: "Menlo Park, CA", venue: "Sequoia Capital", attendees: 150, type: "Pitch Event" },
  { id: 6, title: "Women in Israeli Tech", date: "Mar 8, 2025", time: "12:00 PM PST", location: "San Francisco, CA", venue: "Salesforce Tower", attendees: 200, type: "Conference" },
];

const Events = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 lg:pt-28 pb-20">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Page Header */}
          <div className="mb-12">
            <h1 className="text-4xl lg:text-5xl font-heading font-bold text-foreground mb-4">
              Events & Meetups
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Connect with the Israeli-Jewish community through curated events in Silicon Valley.
            </p>
          </div>

          {/* Search & Filters */}
          <div className="flex flex-col lg:flex-row gap-4 mb-10">
            <div className="relative flex-grow">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search events..."
                className="w-full h-12 pl-12 pr-4 rounded-xl bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent transition-colors"
              />
            </div>
            <Button variant="outline" className="gap-2 h-12">
              <Filter className="w-4 h-4" />
              Filters
            </Button>
          </div>

          {/* Events Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allEvents.map((event, index) => (
              <article
                key={event.id}
                className="group bg-card rounded-2xl border border-border overflow-hidden hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 animate-fade-up opacity-0"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="h-32 bg-gradient-to-br from-accent/20 to-primary/10 relative">
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 text-xs font-medium bg-card/90 backdrop-blur-sm text-foreground rounded-full">{event.type}</span>
                  </div>
                  <div className="absolute bottom-4 right-4 flex items-center gap-1 text-sm text-foreground/80">
                    <Users className="w-4 h-4" />
                    {event.attendees} attending
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-heading font-bold text-foreground mb-4 group-hover:text-accent transition-colors line-clamp-2">{event.title}</h3>
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4 text-accent" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <Clock className="w-4 h-4 text-accent" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4 text-accent" />
                      <span>{event.venue}, {event.location}</span>
                    </div>
                  </div>
                  <Button variant="accent" className="w-full">Register Now</Button>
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

export default Events;
