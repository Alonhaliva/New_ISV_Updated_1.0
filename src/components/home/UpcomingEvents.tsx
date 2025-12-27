import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, MapPin, Users, Clock } from "lucide-react";
import { Link } from "react-router-dom";

const events = [
  {
    id: 1,
    title: "Israeli Tech Founders Meetup",
    date: "Jan 15, 2025",
    time: "6:00 PM PST",
    location: "San Francisco, CA",
    venue: "WeWork, Mission Street",
    attendees: 120,
    type: "Networking",
    image: "gradient-1",
  },
  {
    id: 2,
    title: "Cybersecurity Innovation Summit",
    date: "Jan 22, 2025",
    time: "9:00 AM PST",
    location: "Palo Alto, CA",
    venue: "Stanford University",
    attendees: 250,
    type: "Conference",
    image: "gradient-2",
  },
  {
    id: 3,
    title: "VC Office Hours: Israeli Startups",
    date: "Feb 5, 2025",
    time: "2:00 PM PST",
    location: "Virtual",
    venue: "Zoom",
    attendees: 80,
    type: "Workshop",
    image: "gradient-3",
  },
];

const gradients = {
  "gradient-1": "from-accent/20 to-accent/5",
  "gradient-2": "from-primary/20 to-primary/5",
  "gradient-3": "from-accent/15 to-primary/10",
};

export function UpcomingEvents() {
  return (
    <section className="py-20 lg:py-28 gradient-section">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-accent font-semibold text-sm uppercase tracking-wider mb-2 block">
              Community
            </span>
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-3">
              Upcoming Events
            </h2>
            <p className="text-muted-foreground max-w-xl">
              Connect with the Israeli-Jewish community at our curated events and meetups.
            </p>
          </div>
          <Link to="/events">
            <Button variant="outline" className="gap-2">
              View All Events
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        {/* Events Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event, index) => (
            <article
              key={event.id}
              className="group relative bg-card rounded-2xl border border-border overflow-hidden hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 animate-fade-up opacity-0"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Event Header with gradient */}
              <div className={`h-32 bg-gradient-to-br ${gradients[event.image as keyof typeof gradients]} relative`}>
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 text-xs font-medium bg-card/90 backdrop-blur-sm text-foreground rounded-full">
                    {event.type}
                  </span>
                </div>
                <div className="absolute bottom-4 right-4 flex items-center gap-1 text-sm text-foreground/80">
                  <Users className="w-4 h-4" />
                  {event.attendees} attending
                </div>
              </div>

              {/* Event Content */}
              <div className="p-6">
                <h3 className="text-lg font-heading font-bold text-foreground mb-4 group-hover:text-accent transition-colors line-clamp-2">
                  {event.title}
                </h3>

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

                <Button variant="accent" className="w-full">
                  Register Now
                </Button>
              </div>

              {/* Hover overlay link */}
              <Link
                to={`/events/${event.id}`}
                className="absolute inset-0"
                aria-label={`View ${event.title} details`}
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
