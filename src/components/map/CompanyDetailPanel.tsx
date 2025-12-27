import { Company } from '@/types/company';
import { Button } from '@/components/ui/button';
import { X, MapPin, Users, Globe, Mail, Phone, ExternalLink, Linkedin } from 'lucide-react';

interface CompanyDetailPanelProps {
  company: Company;
  onClose: () => void;
}

export function CompanyDetailPanel({ company, onClose }: CompanyDetailPanelProps) {
  return (
    <div className="bg-card border border-border rounded-2xl shadow-elegant overflow-hidden animate-scale-in">
      {/* Header */}
      <div className="relative p-6 gradient-hero">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors"
          aria-label="Close panel"
        >
          <X className="w-5 h-5 text-primary-foreground" />
        </button>
        
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 rounded-xl bg-primary-foreground/20 flex items-center justify-center shrink-0">
            <span className="text-primary-foreground font-heading font-bold text-2xl">
              {company.logo}
            </span>
          </div>
          <div>
            <h3 className="text-xl font-heading font-bold text-primary-foreground mb-1">
              {company.name}
            </h3>
            <p className="text-accent font-medium">{company.industry}</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-6">
        {/* About */}
        <div>
          <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">
            About
          </h4>
          <p className="text-foreground leading-relaxed">
            {company.description}
          </p>
        </div>

        {/* Details */}
        <div className="space-y-3">
          <div className="flex items-center gap-3 text-sm">
            <MapPin className="w-4 h-4 text-accent shrink-0" />
            <span className="text-foreground">{company.location}</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <Users className="w-4 h-4 text-accent shrink-0" />
            <span className="text-foreground">{company.employees} employees</span>
          </div>
          {company.email && (
            <div className="flex items-center gap-3 text-sm">
              <Mail className="w-4 h-4 text-accent shrink-0" />
              <a href={`mailto:${company.email}`} className="text-foreground hover:text-accent transition-colors">
                {company.email}
              </a>
            </div>
          )}
          {company.phone && (
            <div className="flex items-center gap-3 text-sm">
              <Phone className="w-4 h-4 text-accent shrink-0" />
              <a href={`tel:${company.phone}`} className="text-foreground hover:text-accent transition-colors">
                {company.phone}
              </a>
            </div>
          )}
        </div>

        {/* Israeli Connection */}
        <div className="p-4 rounded-xl bg-accent/10 border border-accent/20">
          <h4 className="text-sm font-semibold text-accent mb-1">Israeli Connection</h4>
          <p className="text-sm text-foreground">{company.connection}</p>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-3">
          {company.website && (
            <Button variant="accent" className="w-full gap-2" asChild>
              <a href={company.website} target="_blank" rel="noopener noreferrer">
                <Globe className="w-4 h-4" />
                Visit Website
                <ExternalLink className="w-4 h-4" />
              </a>
            </Button>
          )}
          {company.linkedin && (
            <Button variant="outline" className="w-full gap-2" asChild>
              <a href={company.linkedin} target="_blank" rel="noopener noreferrer">
                <Linkedin className="w-4 h-4" />
                LinkedIn Profile
              </a>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
