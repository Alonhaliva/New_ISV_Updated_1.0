import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  LogOut,
  Building2,
  Briefcase,
  Calendar,
  Users,
  Plus,
  Edit,
  Trash2,
  Mail,
  Upload,
} from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { Company } from "@/types/company";
import { Job, Event, CommunityMember } from "@/types/admin";
import { companiesData } from "@/types/company";
import { EntityForm } from "@/components/admin/EntityForm";
import { CSVImportModal } from "@/components/admin/CSVImportModal";

const AdminPanel = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("companies");
  const [companies, setCompanies] = useState<Company[]>(companiesData);
  const [jobs, setJobs] = useState<Job[]>([
    { id: 1, title: "Senior Software Engineer", company: "Wiz", logo: "W", location: "San Francisco, CA", type: "Full-time", salary: "$180k - $250k", posted: "2 days ago", tags: ["Python", "AWS", "Kubernetes"] },
    { id: 2, title: "Product Manager", company: "monday.com", logo: "M", location: "San Francisco, CA", type: "Full-time", salary: "$150k - $200k", posted: "3 days ago", tags: ["B2B SaaS", "Agile"] },
  ]);
  const [events, setEvents] = useState<Event[]>([
    { id: 1, title: "Israeli Tech Founders Meetup", date: "Jan 15, 2025", time: "6:00 PM PST", location: "San Francisco, CA", venue: "WeWork, Mission Street", attendees: 120, type: "Networking" },
    { id: 2, title: "Cybersecurity Innovation Summit", date: "Jan 22, 2025", time: "9:00 AM PST", location: "Palo Alto, CA", venue: "Stanford University", attendees: 250, type: "Conference" },
  ]);
  const [members, setMembers] = useState<CommunityMember[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);
  const [formType, setFormType] = useState<"company" | "job" | "event">("company");
  const [showCSVImport, setShowCSVImport] = useState(false);
  const [csvImportType, setCSVImportType] = useState<"company" | "job" | "event">("company");

  useEffect(() => {
    // Check authentication
    const isAuth = localStorage.getItem("admin_authenticated");
    if (!isAuth) {
      navigate("/admin/login");
    }

    // Load community members from localStorage
    const savedMembers = localStorage.getItem('community_members');
    if (savedMembers) {
      setMembers(JSON.parse(savedMembers));
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("admin_authenticated");
    toast({
      title: "Logged out",
      description: "You've been logged out successfully.",
    });
    navigate("/admin/login");
  };

  const handleDelete = (type: string, id: number) => {
    if (!confirm("Are you sure you want to delete this item?")) return;

    switch (type) {
      case "companies":
        setCompanies(companies.filter(c => c.id !== id));
        break;
      case "jobs":
        setJobs(jobs.filter(j => j.id !== id));
        break;
      case "events":
        setEvents(events.filter(e => e.id !== id));
        break;
      case "members":
        setMembers(members.filter(m => m.id !== id));
        break;
    }

    toast({
      title: "Deleted successfully",
      description: `The ${type.slice(0, -1)} has been removed.`,
    });
  };

  const handleSaveEntity = (data: any) => {
    switch (formType) {
      case "companies":
        if (editingItem) {
          setCompanies(companies.map(c => c.id === editingItem.id ? data : c));
        } else {
          setCompanies([...companies, data]);
        }
        break;
      case "jobs":
        if (editingItem) {
          setJobs(jobs.map(j => j.id === editingItem.id ? data : j));
        } else {
          setJobs([...jobs, data]);
        }
        break;
      case "events":
        if (editingItem) {
          setEvents(events.map(e => e.id === editingItem.id ? data : e));
        } else {
          setEvents([...events, data]);
        }
        break;
    }
    setShowAddForm(false);
    setEditingItem(null);
  };

  const handleOpenAddForm = (type: "company" | "job" | "event") => {
    setFormType(type);
    setEditingItem(null);
    setShowAddForm(true);
  };

  const handleOpenEditForm = (type: "company" | "job" | "event", item: any) => {
    setFormType(type);
    setEditingItem(item);
    setShowAddForm(true);
  };

  const handleOpenCSVImport = (type: "company" | "job" | "event") => {
    setCSVImportType(type);
    setShowCSVImport(true);
  };

  const handleCSVImport = (data: any[]) => {
    switch (csvImportType) {
      case "company":
        setCompanies([...companies, ...data]);
        break;
      case "job":
        setJobs([...jobs, ...data]);
        break;
      case "event":
        setEvents([...events, ...data]);
        break;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card border-b border-border shadow-sm">
        <div className="container mx-auto px-4 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
              <Building2 className="w-6 h-6 text-accent-foreground" />
            </div>
            <div>
              <h1 className="text-lg font-heading font-bold text-foreground">Admin Panel</h1>
              <p className="text-xs text-muted-foreground">Silicon Valley Israel Hub</p>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={handleLogout} className="gap-2">
            <LogOut className="w-4 h-4" />
            Logout
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-heading font-bold text-foreground mb-2">Dashboard</h2>
          <p className="text-muted-foreground">Manage your platform content and community members</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="p-6 rounded-2xl bg-card border border-border">
            <div className="flex items-center gap-3 mb-2">
              <Building2 className="w-5 h-5 text-accent" />
              <span className="text-sm font-medium text-muted-foreground">Companies</span>
            </div>
            <div className="text-3xl font-heading font-bold text-foreground">{companies.length}</div>
          </div>
          <div className="p-6 rounded-2xl bg-card border border-border">
            <div className="flex items-center gap-3 mb-2">
              <Briefcase className="w-5 h-5 text-accent" />
              <span className="text-sm font-medium text-muted-foreground">Jobs</span>
            </div>
            <div className="text-3xl font-heading font-bold text-foreground">{jobs.length}</div>
          </div>
          <div className="p-6 rounded-2xl bg-card border border-border">
            <div className="flex items-center gap-3 mb-2">
              <Calendar className="w-5 h-5 text-accent" />
              <span className="text-sm font-medium text-muted-foreground">Events</span>
            </div>
            <div className="text-3xl font-heading font-bold text-foreground">{events.length}</div>
          </div>
          <div className="p-6 rounded-2xl bg-card border border-border">
            <div className="flex items-center gap-3 mb-2">
              <Users className="w-5 h-5 text-accent" />
              <span className="text-sm font-medium text-muted-foreground">Members</span>
            </div>
            <div className="text-3xl font-heading font-bold text-foreground">{members.length}</div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-6">
            <TabsTrigger value="companies" className="gap-2">
              <Building2 className="w-4 h-4" />
              Companies
            </TabsTrigger>
            <TabsTrigger value="jobs" className="gap-2">
              <Briefcase className="w-4 h-4" />
              Jobs
            </TabsTrigger>
            <TabsTrigger value="events" className="gap-2">
              <Calendar className="w-4 h-4" />
              Events
            </TabsTrigger>
            <TabsTrigger value="members" className="gap-2">
              <Users className="w-4 h-4" />
              Members
            </TabsTrigger>
          </TabsList>

          {/* Companies Tab */}
          <TabsContent value="companies">
            <div className="bg-card rounded-2xl border border-border p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-heading font-bold text-foreground">Manage Companies</h3>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => handleOpenCSVImport("company")} className="gap-2">
                    <Upload className="w-4 h-4" />
                    Bulk Import
                  </Button>
                  <Button variant="accent" size="sm" onClick={() => handleOpenAddForm("company")} className="gap-2">
                    <Plus className="w-4 h-4" />
                    Add Company
                  </Button>
                </div>
              </div>
              <div className="space-y-3">
                {companies.map((company) => (
                  <div key={company.id} className="flex items-center justify-between p-4 rounded-xl bg-background border border-border hover:border-accent/30 transition-all">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent font-bold text-lg">
                        {company.logo}
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">{company.name}</h4>
                        <p className="text-sm text-muted-foreground">{company.industry} • {company.location}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm" onClick={() => handleOpenEditForm("company", company)}>
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => handleDelete("companies", company.id)}>
                        <Trash2 className="w-4 h-4 text-destructive" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Jobs Tab */}
          <TabsContent value="jobs">
            <div className="bg-card rounded-2xl border border-border p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-heading font-bold text-foreground">Manage Jobs</h3>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => handleOpenCSVImport("job")} className="gap-2">
                    <Upload className="w-4 h-4" />
                    Bulk Import
                  </Button>
                  <Button variant="accent" size="sm" onClick={() => handleOpenAddForm("job")} className="gap-2">
                    <Plus className="w-4 h-4" />
                    Add Job
                  </Button>
                </div>
              </div>
              <div className="space-y-3">
                {jobs.map((job) => (
                  <div key={job.id} className="flex items-center justify-between p-4 rounded-xl bg-background border border-border hover:border-accent/30 transition-all">
                    <div>
                      <h4 className="font-semibold text-foreground">{job.title}</h4>
                      <p className="text-sm text-muted-foreground">{job.company} • {job.location} • {job.salary}</p>
                      <div className="flex gap-2 mt-2">
                        {job.tags.map(tag => (
                          <span key={tag} className="text-xs px-2 py-1 rounded-full bg-accent/10 text-accent">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm" onClick={() => handleOpenEditForm("job", job)}>
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => handleDelete("jobs", job.id)}>
                        <Trash2 className="w-4 h-4 text-destructive" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Events Tab */}
          <TabsContent value="events">
            <div className="bg-card rounded-2xl border border-border p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-heading font-bold text-foreground">Manage Events</h3>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => handleOpenCSVImport("event")} className="gap-2">
                    <Upload className="w-4 h-4" />
                    Bulk Import
                  </Button>
                  <Button variant="accent" size="sm" onClick={() => handleOpenAddForm("event")} className="gap-2">
                    <Plus className="w-4 h-4" />
                    Add Event
                  </Button>
                </div>
              </div>
              <div className="space-y-3">
                {events.map((event) => (
                  <div key={event.id} className="flex items-center justify-between p-4 rounded-xl bg-background border border-border hover:border-accent/30 transition-all">
                    <div>
                      <h4 className="font-semibold text-foreground">{event.title}</h4>
                      <p className="text-sm text-muted-foreground">{event.date} • {event.time} • {event.venue}</p>
                      <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Users className="w-3 h-3" />
                          {event.attendees} attendees
                        </span>
                        <span className="px-2 py-1 rounded-full bg-accent/10 text-accent">
                          {event.type}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm" onClick={() => handleOpenEditForm("event", event)}>
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => handleDelete("events", event.id)}>
                        <Trash2 className="w-4 h-4 text-destructive" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Members Tab */}
          <TabsContent value="members">
            <div className="bg-card rounded-2xl border border-border p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-heading font-bold text-foreground">Community Members</h3>
                <div className="text-sm text-muted-foreground">
                  Total signups: {members.length}
                </div>
              </div>
              {members.length === 0 ? (
                <div className="text-center py-12">
                  <Mail className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No community signups yet</p>
                  <p className="text-sm text-muted-foreground mt-1">Members will appear here when they join</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {members.map((member) => (
                    <div key={member.id} className="flex items-center justify-between p-4 rounded-xl bg-background border border-border">
                      <div>
                        <h4 className="font-semibold text-foreground">{member.fullName}</h4>
                        <p className="text-sm text-muted-foreground">{member.email}</p>
                        {member.company && (
                          <p className="text-xs text-muted-foreground mt-1">{member.jobTitle} at {member.company}</p>
                        )}
                        <div className="flex gap-2 mt-2">
                          {member.interests.slice(0, 3).map(interest => (
                            <span key={interest} className="text-xs px-2 py-1 rounded-full bg-accent/10 text-accent">
                              {interest}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" onClick={() => window.location.href = `mailto:${member.email}`}>
                          <Mail className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleDelete("members", member.id)}>
                          <Trash2 className="w-4 h-4 text-destructive" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </main>

      {/* Entity Form Modal */}
      {showAddForm && (
        <EntityForm
          type={formType}
          entity={editingItem}
          onSave={handleSaveEntity}
          onClose={() => {
            setShowAddForm(false);
            setEditingItem(null);
          }}
        />
      )}

      {/* CSV Import Modal */}
      {showCSVImport && (
        <CSVImportModal
          type={csvImportType}
          onImport={handleCSVImport}
          onClose={() => setShowCSVImport(false)}
        />
      )}
    </div>
  );
};

export default AdminPanel;

