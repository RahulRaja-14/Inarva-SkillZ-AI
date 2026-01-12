export interface AnalysisResult {
  score: number;
  keywordMatches: { keyword: string; found: boolean }[];
  strengths: string[];
  gaps: string[];
  suggestions: string[];
}

// Common ATS-relevant keywords by category
const skillCategories = {
  technical: [
    "javascript", "typescript", "python", "java", "react", "node.js", "sql", "aws",
    "docker", "kubernetes", "git", "ci/cd", "api", "rest", "graphql", "mongodb",
    "postgresql", "redis", "linux", "azure", "gcp", "terraform", "jenkins"
  ],
  soft: [
    "leadership", "communication", "teamwork", "problem-solving", "analytical",
    "project management", "agile", "scrum", "collaboration", "mentoring"
  ],
  action: [
    "developed", "implemented", "designed", "managed", "led", "created",
    "optimized", "improved", "delivered", "achieved", "reduced", "increased"
  ]
};

export const analyzeResume = (resume: string, jobDescription: string): AnalysisResult => {
  const resumeLower = resume.toLowerCase();
  const jobLower = jobDescription.toLowerCase();

  // Extract keywords from job description
  const extractedKeywords: string[] = [];
  
  // Find all skill keywords mentioned in job description
  Object.values(skillCategories).flat().forEach(skill => {
    if (jobLower.includes(skill.toLowerCase())) {
      extractedKeywords.push(skill);
    }
  });

  // Also extract any words that appear 2+ times in job description (likely important)
  const words = jobLower.match(/\b[a-z]{4,}\b/g) || [];
  const wordCount: Record<string, number> = {};
  words.forEach(word => {
    wordCount[word] = (wordCount[word] || 0) + 1;
  });
  
  Object.entries(wordCount).forEach(([word, count]) => {
    if (count >= 2 && !extractedKeywords.includes(word)) {
      extractedKeywords.push(word);
    }
  });

  // Limit to top 15 most relevant keywords
  const topKeywords = extractedKeywords.slice(0, 15);

  // Check which keywords are in the resume
  const keywordMatches = topKeywords.map(keyword => ({
    keyword,
    found: resumeLower.includes(keyword.toLowerCase())
  }));

  const matchedCount = keywordMatches.filter(k => k.found).length;
  const keywordScore = topKeywords.length > 0 ? (matchedCount / topKeywords.length) * 40 : 20;

  // Check for action verbs
  const actionVerbsFound = skillCategories.action.filter(verb => 
    resumeLower.includes(verb.toLowerCase())
  );
  const actionVerbScore = Math.min(actionVerbsFound.length * 3, 20);

  // Check for quantifiable achievements
  const hasNumbers = /\d+%|\d+\s*(years?|months?|projects?|clients?|users?|team)/i.test(resume);
  const quantificationScore = hasNumbers ? 15 : 0;

  // Check formatting basics
  const hasEducation = /education|degree|bachelor|master|phd|university|college/i.test(resume);
  const hasExperience = /experience|work|employment|position/i.test(resume);
  const hasSkills = /skills?|proficient|expertise/i.test(resume);
  const structureScore = (hasEducation ? 5 : 0) + (hasExperience ? 10 : 0) + (hasSkills ? 10 : 0);

  const totalScore = Math.min(Math.round(keywordScore + actionVerbScore + quantificationScore + structureScore), 100);

  // Generate strengths
  const strengths: string[] = [];
  if (matchedCount > topKeywords.length * 0.6) {
    strengths.push("Strong keyword alignment with job requirements");
  }
  if (actionVerbsFound.length >= 5) {
    strengths.push("Good use of action verbs to describe achievements");
  }
  if (hasNumbers) {
    strengths.push("Includes quantifiable achievements and metrics");
  }
  if (hasEducation && hasExperience && hasSkills) {
    strengths.push("Well-structured with key resume sections");
  }

  // Generate gaps
  const gaps: string[] = [];
  const missingKeywords = keywordMatches.filter(k => !k.found).map(k => k.keyword);
  if (missingKeywords.length > 3) {
    gaps.push(`Missing ${missingKeywords.length} important keywords from job description`);
  }
  if (actionVerbsFound.length < 3) {
    gaps.push("Limited use of action verbs to describe experience");
  }
  if (!hasNumbers) {
    gaps.push("No quantifiable achievements or metrics found");
  }
  if (!hasEducation) {
    gaps.push("Education section may be missing or unclear");
  }

  // Generate suggestions
  const suggestions: string[] = [];
  if (missingKeywords.length > 0) {
    suggestions.push(`Add these keywords where relevant: ${missingKeywords.slice(0, 5).join(", ")}`);
  }
  if (!hasNumbers) {
    suggestions.push("Include specific numbers and percentages to quantify your achievements");
  }
  if (actionVerbsFound.length < 5) {
    suggestions.push("Start bullet points with strong action verbs like 'Developed', 'Implemented', 'Led'");
  }
  suggestions.push("Ensure your resume is in a simple, ATS-friendly format (avoid tables, images, headers/footers)");
  suggestions.push("Tailor your resume for each application by matching job-specific terminology");

  return {
    score: totalScore,
    keywordMatches,
    strengths: strengths.length > 0 ? strengths : ["Resume submitted for analysis"],
    gaps: gaps.length > 0 ? gaps : ["No major gaps identified"],
    suggestions
  };
};
