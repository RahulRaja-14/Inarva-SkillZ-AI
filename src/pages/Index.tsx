
import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { companies } from "@/lib/companyData";
import CompanySelector from "@/components/CompanySelector";
import ChatMessage from "@/components/ChatMessage";
import ChatInput from "@/components/ChatInput";
import { useChat } from "@/hooks/useChat";
import { FileSearch, RotateCcw, MessageSquare, Sparkles, LogOut } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { supabase } from "@/integrations/supabase/client";
import { Auth } from "@/components/Auth";
import { Session } from '@supabase/supabase-js';

const Index = () => {
  const [selectedCompany, setSelectedCompany] = useState<string | null>(null);
  const { messages, isLoading, sendMessage, clearMessages } = useChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })

    return () => subscription.unsubscribe()
  }, [])

  const selectedCompanyData = companies.find(c => c.id === selectedCompany);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = (content: string, displayContent?: string) => {
    sendMessage(content, selectedCompany, displayContent);
  };

  const handleReset = () => {
    clearMessages();
    setSelectedCompany(null);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  if (!session) {
    return <Auth />;
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="gradient-hero text-primary-foreground py-6 px-6 shadow-md relative">
        <div className="max-w-6xl mx-auto flex items-center justify-center relative">

          {/* Left: Circular Logo */}
          <div className="absolute left-0 top-1/2 -translate-y-1/2 flex items-center">
            <div className="w-16 h-16 md:w-24 md:h-24 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center overflow-hidden shadow-lg p-1">
              <img src="/logo.png" alt="Resume Ally" className="w-full h-full object-cover rounded-full" />
            </div>
          </div>

          {/* Center: Heading */}
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight drop-shadow-md bg-clip-text text-transparent bg-gradient-to-r from-white to-white/80">
              Skillz AI
            </h1>
            <p className="text-primary-foreground/90 mt-2 text-sm md:text-base font-medium max-w-xl mx-auto">
              AI-Powered Resume Analysis & Gap Assessment
            </p>
          </div>

          {/* Right: Buttons */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 flex items-center gap-2">
            {messages.length > 0 && (
              <Button
                onClick={handleReset}
                variant="ghost"
                className="text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">New Chat</span>
              </Button>
            )}
            <Button
              onClick={handleLogout}
              variant="ghost"
              className="text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10"
            >
              <LogOut className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Sign Out</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-6 py-8 flex flex-col">
        {/* Company Selector */}
        <div className="mb-6">
          <CompanySelector
            selectedCompany={selectedCompany}
            onSelect={setSelectedCompany}
          />
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col bg-card rounded-2xl border border-border shadow-card overflow-hidden">
          {messages.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
              <div className="w-16 h-16 rounded-2xl gradient-hero flex items-center justify-center mb-6">
                <MessageSquare className="w-8 h-8 text-primary-foreground" />
              </div>
              <h2 className="text-xl font-semibold text-foreground mb-2">
                Start Your Resume Analysis
              </h2>
              <p className="text-muted-foreground max-w-md mb-6">
                {selectedCompany
                  ? "Paste your resume content below to get a detailed analysis of how well you match the selected company\'s requirements."
                  : "Select a company above, then paste your resume to see how well you match their requirements."}
              </p>

              {/* Quick Start Prompts */}
              <div className="flex flex-wrap gap-2 justify-center">
                {[
                  "Analyze my resume",
                  "What skills should I add?",
                  "Compare me to requirements",
                ].map((prompt) => (
                  <button
                    key={prompt}
                    onClick={() => handleSend(prompt)}
                    disabled={isLoading}
                    className="px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-sm hover:bg-secondary/80 transition-colors"
                  >
                    <Sparkles className="w-3 h-3 inline mr-1.5" />
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <ScrollArea className="flex-1 p-6">
              <div className="space-y-6">
                {messages.map((message, index) => (
                  <ChatMessage key={index} message={message} />
                ))}
                {isLoading && messages[messages.length - 1]?.role === "user" && (
                  <div className="flex gap-3 animate-fade-in">
                    <div className="w-8 h-8 rounded-full gradient-hero flex items-center justify-center">
                      <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                    </div>
                    <div className="bg-card border border-border shadow-soft rounded-2xl rounded-tl-md px-4 py-3">
                      <div className="flex gap-1.5">
                        <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" />
                        <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce delay-100" />
                        <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce delay-200" />
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            </ScrollArea>
          )}

          {/* Input Area */}
          <div className="p-4 border-t border-border bg-secondary/30">
            <ChatInput
              onSend={handleSend}
              isLoading={isLoading}
              selectedCompanyName={selectedCompanyData?.name || selectedCompany}
              placeholder={
                selectedCompany
                  ? `Paste your resume for ${selectedCompanyData?.name || selectedCompany}...`
                  : "Select a company above, then paste your resume here..."
              }
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-6">
        <div className="max-w-4xl mx-auto px-6 text-center text-sm text-muted-foreground">
          <p>AI-powered analysis based on company skill databases. Results are estimates for guidance only.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
