import { Textarea } from "@/components/ui/textarea";
import { FileText } from "lucide-react";

interface ResumeInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  label: string;
}

const ResumeInput = ({ value, onChange, placeholder, label }: ResumeInputProps) => {
  return (
    <div className="space-y-3">
      <label className="flex items-center gap-2 text-sm font-semibold text-foreground">
        <FileText className="w-4 h-4 text-primary" />
        {label}
      </label>
      <Textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="min-h-[200px] resize-none bg-card border-border shadow-soft focus:ring-2 focus:ring-primary/20 transition-all"
      />
    </div>
  );
};

export default ResumeInput;
