import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Search, Filter, MapPin, Users, Map, List, ExternalLink } from "lucide-react";
import { companiesData, Company } from "@/types/company";
import CompanyMap from "@/components/map/CompanyMap";
import { CompanyDetailPanel } from "@/components/map/CompanyDetailPanel";

const MAPBOX_TOKEN = 'pk.eyJ1IjoiYWxvbmhhbGl2YTEyMzQ1NjciLCJhIjoiY21qbzB6bmEzM2NtcDNjcTNpeGFmcnRtcSJ9.32F9IVgxNX3cYb5vO-3jOw';

const Companies = () => {
  const [viewMode, setViewMode] = useState<'list' | 'map'>('map');
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);

  const handleCompanySelect = (company: Company | null) => {
    setSelectedCompany(company);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 lg:pt-28 pb-20">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-4xl lg:text-5xl font-heading font-bold text-foreground mb-4">
              Companies Directory
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Explore Israeli-founded and Israeli-led companies making an impact in Silicon Valley.
            </p>
          </div>

          {/* Controls */}
          <div className="flex flex-col lg:flex-row gap-4 mb-8">
            <div className="relative flex-grow">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search companies by name or industry..."
                className="w-full h-12 pl-12 pr-4 rounded-xl bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent transition-colors"
              />
            </div>
            <Button variant="outline" className="gap-2 h-12">
              <Filter className="w-4 h-4" />
              Filters
            </Button>
            
            {/* View Toggle */}
            <div className="flex rounded-xl border border-border overflow-hidden">
              <button
                onClick={() => setViewMode('map')}
                className={`flex items-center gap-2 px-4 h-12 transition-colors ${
                  viewMode === 'map' 
                    ? 'bg-accent text-accent-foreground' 
                    : 'bg-card text-muted-foreground hover:bg-muted'
                }`}
              >
                <Map className="w-4 h-4" />
                Map
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`flex items-center gap-2 px-4 h-12 transition-colors ${
                  viewMode === 'list' 
                    ? 'bg-accent text-accent-foreground' 
                    : 'bg-card text-muted-foreground hover:bg-muted'
                }`}
              >
                <List className="w-4 h-4" />
                List
              </button>
            </div>
          </div>

          {viewMode === 'map' ? (
            <>
              {/* Map View */}
              <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 h-[600px] rounded-2xl overflow-hidden border border-border bg-muted">
                  <CompanyMap
                    companies={companiesData}
                    accessToken={MAPBOX_TOKEN}
                    onCompanySelect={handleCompanySelect}
                    selectedCompany={selectedCompany}
                  />
                </div>

                {/* Detail Panel */}
                <div className="lg:col-span-1">
                  {selectedCompany ? (
                    <CompanyDetailPanel 
                      company={selectedCompany} 
                      onClose={() => setSelectedCompany(null)} 
                    />
                  ) : (
                    <div className="h-full min-h-[400px] rounded-2xl border border-border bg-card p-6 flex flex-col items-center justify-center text-center">
                      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                        <MapPin className="w-8 h-8 text-muted-foreground" />
                      </div>
                      <h3 className="font-heading font-semibold text-foreground mb-2">
                        Select a Company
                      </h3>
                      <p className="text-sm text-muted-foreground max-w-xs">
                        Click on any pin on the map to view detailed information about the company.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Company List Below Map */}
              <div className="mt-8">
                <h2 className="text-xl font-heading font-bold text-foreground mb-4">
                  All Companies ({companiesData.length})
                </h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {companiesData.map((company) => (
                    <button
                      key={company.id}
                      onClick={() => handleCompanySelect(company)}
                      className={`p-4 rounded-xl border text-left transition-all duration-200 ${
                        selectedCompany?.id === company.id
                          ? 'border-accent bg-accent/10'
                          : 'border-border bg-card hover:border-accent/50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center shrink-0">
                          <span className="text-primary-foreground font-bold">{company.logo}</span>
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-semibold text-foreground truncate">{company.name}</h4>
                          <p className="text-sm text-muted-foreground truncate">{company.industry}</p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </>
          ) : (
            /* List View */
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {companiesData.map((company, index) => (
                <article
                  key={company.id}
                  className="group bg-card rounded-2xl border border-border p-6 hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 animate-fade-up opacity-0"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className="w-14 h-14 rounded-xl bg-primary flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-300">
                    <span className="text-primary-foreground font-heading font-bold text-xl">{company.logo}</span>
                  </div>
                  <h3 className="text-xl font-heading font-bold text-foreground mb-2 group-hover:text-accent transition-colors">
                    {company.name}
                  </h3>
                  <p className="text-accent font-medium text-sm mb-3">{company.industry}</p>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{company.description}</p>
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
                  <div className="pt-4 border-t border-border flex items-center justify-between">
                    <p className="text-sm text-muted-foreground line-clamp-1 flex-grow">{company.connection}</p>
                    {company.website && (
                      <a 
                        href={company.website} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="p-2 text-muted-foreground hover:text-accent transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Companies;
