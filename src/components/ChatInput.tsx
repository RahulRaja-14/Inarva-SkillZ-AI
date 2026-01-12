import { useState, KeyboardEvent, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Send, Loader2, Paperclip, X, FileText } from "lucide-react";
import * as pdfjsLib from 'pdfjs-dist';
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { supabase } from "@/integrations/supabase/client";

// Initialize PDF.js worker
pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`;

interface ChatInputProps {
  onSend: (message: string, displayMessage?: string) => void;
  isLoading: boolean;
  placeholder?: string;
  selectedCompanyName?: string;
}

interface UploadedFile {
  name: string;
  content: string;
}

const ChatInput = ({ onSend, isLoading, placeholder, selectedCompanyName }: ChatInputProps) => {
  const [input, setInput] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<UploadedFile | null>(null);

  const handleSend = () => {
    if ((input.trim() || uploadedFile) && !isLoading && !isUploading) {
      // 1. Construct the analysis request
      let messageToSend = input.trim();
      let displayMessage = input.trim();

      if (uploadedFile) {
        let targetContext = "General Software Engineering Market";
        if (selectedCompanyName) {
          targetContext = `Target Company: ${selectedCompanyName}`;
        } else {
          targetContext = "Target Company: [INFER FROM USER MESSAGE OR RESUME CONTENT] (If none found, assume General Software Engineering Market)";
        }

        const analysisRequest = `
Analyze the uploaded resume against the ${targetContext}.

User Note/Context: "${input.trim()}"

Please provide the response in this specific Markdown format:

### 🎯 Match Analysis
- Detailed breakdown of how skills align with specific requirements for this role/company.
- Highlight 3 key strengths.

### 📉 Gap Analysis (Classified)
Classify missing skills into these categories:
- **Core Skills**: Must-have for this role/company (high priority).
- **Supporting Skills**: Nice-to-have, improves profile strength.
- **Optional Skills**: Beneficial but low priority.

### 🗺️ Personalized 30-60-90 Day Roadmap
Create a concrete learning plan to bridge these gaps.
- **Phase 1 (Days 0-30): Core Foundation**
  - Focus on critical gaps.
  - Suggest specific concepts/resources.
- **Phase 2 (Days 31-60): Advanced & Supporting**
  - Deepen core skills + start supporting skills.
- **Phase 3 (Days 61-90): Mastery & Projects**
  - Build a project demonstrating these skills.
  - Mock interview prep specific to the target company.

### 💡 Final Career Tip
- One "Insider Tip" specific to the target company's culture or hiring process.

RESUME CONTENT:
${uploadedFile.content}`;

        messageToSend = analysisRequest;
        displayMessage = displayMessage
          ? `📄 **${uploadedFile.name}**\n\n${displayMessage}`
          : `📄 **${uploadedFile.name}**\n\n(Requested analysis)`;
      }

      onSend(messageToSend, displayMessage);

      // Reset state
      setInput("");
      setUploadedFile(null);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const extractTextFromPdf = async (file: File): Promise<string> => {
    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      let fullText = "";

      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();
        const pageText = textContent.items.map((item: any) => item.str).join(" ");
        fullText += pageText + "\n";
      }

      return fullText;
    } catch (error) {
      console.error("Error extracting text from PDF:", error);
      throw new Error("Failed to extract text from PDF");
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      let content = "";
      if (file.type === "application/pdf") {
        content = await extractTextFromPdf(file);
      } else if (file.type === "text/plain") {
        content = await file.text();
      } else {
        toast.error("Unsupported file type. Please upload a PDF or TXT file.");
        setIsUploading(false);
        return;
      }

      setUploadedFile({
        name: file.name,
        content: content
      });

      // Upload to Supabase Storage
      const filePath = `${crypto.randomUUID()}-${file.name}`;
      const { error: uploadError } = await supabase.storage
        .from('resumes')
        .upload(filePath, file);

      if (uploadError) {
        console.error("Supabase upload error:", uploadError);
        toast.error("File text extracted, but cloud backup failed.");
      } else {
        toast.success("File uploaded to cloud and attached!");
      }

    } catch (error) {
      console.error("File upload error:", error);
      toast.error("Failed to process file. Please try again.");
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const clearFile = () => {
    setUploadedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="flex flex-col gap-2">
      {uploadedFile && (
        <div className="flex items-center gap-2 p-2 bg-secondary/30 rounded-lg border border-primary/20 self-start animate-fade-in">
          <FileText className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-foreground">{uploadedFile.name}</span>
          <button
            onClick={clearFile}
            className="p-1 hover:bg-destructive/10 rounded-full text-muted-foreground hover:text-destructive transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <div className="flex gap-3 items-end">
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept=".pdf,.txt"
          className="hidden"
        />
        <Button
          variant="outline"
          size="icon"
          className={cn(
            "h-[60px] w-[60px] shrink-0 rounded-xl border-border bg-card shadow-soft hover:bg-secondary/50",
            uploadedFile ? "border-primary/50 text-primary" : "text-muted-foreground"
          )}
          onClick={() => fileInputRef.current?.click()}
          disabled={isLoading || isUploading}
        >
          {isUploading ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <Paperclip className="w-5 h-5" />
          )}
        </Button>
        <Textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={
            placeholder ||
            (uploadedFile
              ? "Add context for your resume analysis... (e.g., 'Analyze for Google')"
              : "Type your message...")
          }
          disabled={isLoading || isUploading}
          className="min-h-[60px] max-h-[200px] resize-none bg-card border-border shadow-soft"
          rows={2}
        />
        <Button
          onClick={handleSend}
          disabled={(!input.trim() && !uploadedFile) || isLoading || isUploading}
          size="lg"
          className="gradient-hero text-primary-foreground h-[60px] px-6 shadow-elevated hover:opacity-90 transition-all"
        >
          {isLoading ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <Send className="w-5 h-5" />
          )}
        </Button>
      </div>
    </div>
  );
};

export default ChatInput;
