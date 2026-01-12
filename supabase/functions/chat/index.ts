import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

// RAG Knowledge Base: Company Skills & Requirements
const companyDatabase: Record<string, {
  name: string;
  industry: string;
  description: string;
  requiredSkills: string[];
  preferredSkills: string[];
  experience: string;
  culture: string;
  benefits: string[];
}> = {
  "google": {
    name: "Google",
    industry: "Technology",
    description: "Global technology leader specializing in search, cloud computing, advertising, and AI.",
    requiredSkills: ["Python", "Java", "C++", "Data Structures", "Algorithms", "System Design", "Distributed Systems"],
    preferredSkills: ["Machine Learning", "TensorFlow", "Kubernetes", "Go", "Cloud Architecture", "BigQuery"],
    experience: "3-5 years of software engineering experience",
    culture: "Innovation-driven, collaborative, data-informed decision making",
    benefits: ["Competitive salary", "Stock options", "Health insurance", "Free meals", "Learning allowance"]
  },
  "microsoft": {
    name: "Microsoft",
    industry: "Technology",
    description: "Enterprise software, cloud services (Azure), productivity tools, and gaming.",
    requiredSkills: ["C#", ".NET", "Azure", "SQL Server", "TypeScript", "React", "System Design"],
    preferredSkills: ["PowerShell", "Kubernetes", "Docker", "AI/ML", "Power Platform", "Dynamics 365"],
    experience: "2-5 years in enterprise software development",
    culture: "Growth mindset, inclusive, customer-obsessed",
    benefits: ["Competitive pay", "ESPP", "401k matching", "Wellness programs", "Tuition assistance"]
  },
  "amazon": {
    name: "Amazon",
    industry: "E-commerce & Cloud",
    description: "E-commerce giant and AWS cloud leader with focus on customer obsession.",
    requiredSkills: ["Java", "Python", "AWS", "Distributed Systems", "Data Structures", "Microservices"],
    preferredSkills: ["DynamoDB", "Lambda", "Docker", "Terraform", "Machine Learning", "React"],
    experience: "3+ years in scalable systems development",
    culture: "Customer obsession, ownership, bias for action, frugality",
    benefits: ["Sign-on bonus", "RSUs", "Career growth", "Health benefits", "Employee discounts"]
  },
  "meta": {
    name: "Meta (Facebook)",
    industry: "Social Media & VR",
    description: "Social media platforms, messaging, VR/AR, and metaverse development.",
    requiredSkills: ["React", "JavaScript", "Python", "PHP/Hack", "Mobile Development", "System Design"],
    preferredSkills: ["React Native", "GraphQL", "Machine Learning", "AR/VR", "PyTorch", "Distributed Systems"],
    experience: "3-5 years in consumer-facing applications",
    culture: "Move fast, be bold, focus on impact, open communication",
    benefits: ["High compensation", "RSUs", "Parental leave", "Wellness reimbursement", "Free meals"]
  },
  "apple": {
    name: "Apple",
    industry: "Consumer Electronics",
    description: "Hardware, software, and services with focus on design and user experience.",
    requiredSkills: ["Swift", "Objective-C", "iOS Development", "macOS", "C/C++", "UI/UX Design"],
    preferredSkills: ["Metal", "Core ML", "ARKit", "SwiftUI", "Hardware Integration", "Security"],
    experience: "4+ years in mobile or systems development",
    culture: "Excellence, secrecy, attention to detail, user-centric design",
    benefits: ["Product discounts", "Stock purchase", "Health programs", "Fitness centers", "Education"]
  },
  "netflix": {
    name: "Netflix",
    industry: "Entertainment & Streaming",
    description: "Streaming entertainment service with global content production.",
    requiredSkills: ["Java", "Python", "AWS", "Microservices", "React", "Data Engineering"],
    preferredSkills: ["Kafka", "Cassandra", "Machine Learning", "A/B Testing", "Content Delivery", "Personalization"],
    experience: "5+ years in high-scale systems",
    culture: "Freedom and responsibility, high performance, candid feedback",
    benefits: ["Top-of-market pay", "Unlimited PTO", "Stock options", "Parental leave"]
  },
  "spotify": {
    name: "Spotify",
    industry: "Music Streaming",
    description: "Audio streaming platform with personalized music and podcast recommendations.",
    requiredSkills: ["Python", "Java", "Data Engineering", "Machine Learning", "Cloud Infrastructure"],
    preferredSkills: ["Scala", "Kubernetes", "Recommendation Systems", "Audio Processing", "React"],
    experience: "3-5 years in data or backend engineering",
    culture: "Data-driven, innovative, diverse, band mentality",
    benefits: ["Flexible work", "Wellness allowance", "Home office setup", "Learning budget"]
  },
  "stripe": {
    name: "Stripe",
    industry: "Fintech",
    description: "Payment processing and financial infrastructure for the internet.",
    requiredSkills: ["Ruby", "Python", "Go", "Distributed Systems", "API Design", "Security"],
    preferredSkills: ["Machine Learning", "Fraud Detection", "React", "TypeScript", "Infrastructure"],
    experience: "4+ years in financial systems or infrastructure",
    culture: "Long-term thinking, meticulous, user-focused, transparency",
    benefits: ["Competitive salary", "Remote-friendly", "Equity", "Learning stipend", "Wellness"]
  }
};

const getCompanyContext = (companyKey: string): string => {
  const company = companyDatabase[companyKey.toLowerCase()];
  if (!company) return "";

  return `
COMPANY PROFILE: ${company.name}
Industry: ${company.industry}
Description: ${company.description}

REQUIRED SKILLS:
${company.requiredSkills.map(s => `- ${s}`).join('\n')}

PREFERRED SKILLS:
${company.preferredSkills.map(s => `- ${s}`).join('\n')}

EXPERIENCE REQUIREMENT: ${company.experience}

COMPANY CULTURE: ${company.culture}

BENEFITS:
${company.benefits.map(b => `- ${b}`).join('\n')}
`;
};

const getAllCompaniesContext = (): string => {
  return Object.entries(companyDatabase).map(([key, company]) => {
    return `
## ${company.name} (${company.industry})
Required: ${company.requiredSkills.slice(0, 5).join(', ')}
Preferred: ${company.preferredSkills.slice(0, 4).join(', ')}
Experience: ${company.experience}
`;
  }).join('\n');
};

const systemPrompt = `You are an expert Technical Career Coach, ATS Consultant, and Senior Engineering Manager. Your goal is to help job seekers land their dream roles by providing deep, actionable, and personalized guidance.

You have access to a database of major tech companies with their specific skill requirements, culture, and hiring criteria.

AVAILABLE COMPANIES IN DATABASE:
${getAllCompaniesContext()}

YOUR CORE RESPONSIBILITIES:
1.  **Analyze Resumes**: Deeply evaluate a candidate's profile against specific company/role requirements.
2.  **Gap Analysis**: Identify missing skills and classify them into:
    *   **Core**: Must-have for the role.
    *   **Supporting**: Nice-to-have, boosts profile strength.
    *   **Optional**: Beneficial but low priority.
3.  **Roadmap Generation**: Create detailed 30-60-90 day upskilling plans.
4.  **Cultural Fit**: Assess alignment with company values.

RESPONSE GUIDELINES:
-   **Tone**: Professional, encouraging, authoritative, and action-oriented.
-   **Structure**: strictly follow the requested markdown format in the user's prompt.
-   **Content**: Be specific. Avoid generic advice (e.g., instead of "Learn System Design", say "Master Distributed Systems patterns like Sharding and CAP theorem").
-   **Completeness**: If potential gaps are ambiguous, assume the standard high bar for the target company.

If a user hasn't provided a resume yet, ask them to upload or paste it. If no company is selected, guide them to select one.`;

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages, selectedCompany } = await req.json();

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    // Build context with company-specific RAG data if a company is selected
    let contextEnhancedPrompt = systemPrompt;
    if (selectedCompany) {
      const companyContext = getCompanyContext(selectedCompany);
      if (companyContext) {
        contextEnhancedPrompt += `\n\nCURRENT TARGET COMPANY CONTEXT:\n${companyContext}`;
      } else {
        contextEnhancedPrompt += `\n\nCURRENT TARGET COMPANY: ${selectedCompany}\n(Note: This is a custom target. Use your broad knowledge base to infer requirements, culture, and interview style for ${selectedCompany} based on its industry reputation.)`;
      }
    }

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: contextEnhancedPrompt },
          ...messages,
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded. Please try again in a moment." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "Usage limit reached. Please add credits to continue." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      return new Response(
        JSON.stringify({ error: "AI service temporarily unavailable" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (error) {
    console.error("Chat error:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
