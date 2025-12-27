import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { FeaturedCompanies } from "@/components/home/FeaturedCompanies";
import { LatestJobs } from "@/components/home/LatestJobs";
import { UpcomingEvents } from "@/components/home/UpcomingEvents";
import { CTASection } from "@/components/home/CTASection";
import CompanyMap from "@/components/map/CompanyMap";
import { CompanyDetailPanel } from "@/components/map/CompanyDetailPanel";
import { companiesData, Company } from "@/types/company";

const MAPBOX_TOKEN = 'pk.eyJ1IjoiYWxvbmhhbGl2YTEyMzQ1NjciLCJhIjoiY21qbzB6bmEzM2NtcDNjcTNpeGFmcnRtcSJ9.32F9IVgxNX3cYb5vO-3jOw';

const Index = () => {
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);

  const handleCompanySelect = (company: Company | null) => {
    setSelectedCompany(company);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        
        {/* Interactive Map Section */}
        <section className="py-12 lg:py-16">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="mb-8 text-center">
              <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-4">
                Explore Our Community
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Discover Israeli companies across Silicon Valley
              </p>
            </div>
            
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 h-[600px] rounded-2xl overflow-hidden border border-border bg-muted">
                <CompanyMap
                  companies={companiesData}
                  accessToken={MAPBOX_TOKEN}
                  onCompanySelect={handleCompanySelect}
                  selectedCompany={selectedCompany}
                />
              </div>

              <div className="lg:col-span-1">
                {selectedCompany ? (
                  <CompanyDetailPanel 
                    company={selectedCompany} 
                    onClose={() => setSelectedCompany(null)} 
                  />
                ) : (
                  <div className="h-full min-h-[400px] rounded-2xl border border-border bg-card p-6 flex flex-col items-center justify-center text-center">
                    <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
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
          </div>
        </section>

        <FeaturedCompanies />
        <LatestJobs />
        <UpcomingEvents />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
