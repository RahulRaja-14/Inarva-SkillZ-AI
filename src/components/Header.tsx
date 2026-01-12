import { FileSearch } from "lucide-react";

const Header = () => {
  return (
    <header className="gradient-hero text-primary-foreground py-16 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-3 bg-primary-foreground/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
          <FileSearch className="w-5 h-5" />
          <span className="text-sm font-medium">AI-Powered Resume Analysis</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
          ATS Resume Scanner
        </h1>
        <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
          Optimize your resume for Applicant Tracking Systems. Get instant feedback on keyword matches, formatting, and ATS compatibility.
        </p>
      </div>
    </header>
  );
};

export default Header;
