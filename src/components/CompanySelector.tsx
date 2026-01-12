import { companies } from "@/lib/companyData";
import { cn } from "@/lib/utils";
import { Building2 } from "lucide-react";

interface CompanySelectorProps {
  selectedCompany: string | null;
  onSelect: (companyId: string) => void;
}

const CompanySelector = ({ selectedCompany, onSelect }: CompanySelectorProps) => {

  return (
    <div className="space-y-4">
      <label className="flex items-center gap-2 text-sm font-semibold text-foreground/80">
        <Building2 className="w-4 h-4 text-primary" />
        Select Target Company
      </label>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {companies.map((company) => (
          <button
            key={company.id}
            onClick={() => onSelect(company.id)}
            className={cn(
              "group flex flex-col items-center gap-3 p-4 rounded-xl border transition-all duration-300 relative overflow-hidden",
              selectedCompany === company.id
                ? "bg-primary/20 border-primary ring-1 ring-primary shadow-[0_0_20px_rgba(var(--primary),0.3)]"
                : "bg-card/50 hover:bg-card hover:border-primary/50 hover:shadow-lg border-white/10"
            )}
          >
            <div className={cn(
              "absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 transition-opacity duration-300",
              selectedCompany === company.id ? "opacity-100" : "group-hover:opacity-50"
            )} />

            <span className="text-3xl relative z-10 filter drop-shadow-sm transition-transform duration-300 group-hover:scale-110">
              {company.logo}
            </span>
            <div className="relative z-10 text-center">
              <span className="block text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                {company.name}
              </span>
              <span className="block text-xs text-muted-foreground group-hover:text-foreground/80 transition-colors">
                {company.industry}
              </span>
            </div>
          </button>
        ))}
      </div>

      {selectedCompany && (
        <CompanyDetails companyId={selectedCompany} />
      )}
    </div>
  );
};

const CompanyDetails = ({ companyId }: { companyId: string }) => {
  const company = companies.find(c => c.id === companyId);
  if (!company) return null;

  return (
    <div className="mt-6 p-6 bg-card/40 backdrop-blur-md rounded-2xl border border-white/10 animate-fade-in shadow-xl">
      <div className="flex items-center gap-4 mb-6">
        <span className="text-4xl filter drop-shadow-md p-2 bg-background/50 rounded-xl border border-white/10">
          {company.logo}
        </span>
        <div>
          <h3 className="text-xl font-bold text-foreground bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
            {company.name}
          </h3>
          <p className="text-sm text-muted-foreground">{company.industry}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 text-sm">
        <div className="space-y-3">
          <p className="font-semibold text-foreground flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            Required Skills
          </p>
          <div className="flex flex-wrap gap-2">
            {company.requiredSkills.map(skill => (
              <span key={skill} className="px-3 py-1 bg-primary/20 text-primary-foreground border border-primary/20 rounded-md text-xs font-medium backdrop-blur-sm">
                {skill}
              </span>
            ))}
          </div>
        </div>
        <div className="space-y-3">
          <p className="font-semibold text-foreground flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            Preferred Skills
          </p>
          <div className="flex flex-wrap gap-2">
            {company.preferredSkills.map(skill => (
              <span key={skill} className="px-3 py-1 bg-accent/20 text-accent-foreground border border-accent/20 rounded-md text-xs font-medium backdrop-blur-sm">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanySelector;
