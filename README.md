
# Inarva-SkillZ-AI: AI-Powered Resume Analysis and Skill Gap Identification

This repository contains the source code for **Inarva-SkillZ-AI**, a smart recruiting assistant that helps bridge the gap between job requirements and candidate qualifications. The application allows users to upload their resume, which is then analyzed against a specific job description to provide a skill match percentage and a detailed gap analysis.

---

## 1. Problem Statement

Job seekers often struggle to understand why they are not selected for a position, while recruiters spend countless hours manually screening resumes to find the best fit. This manual process is time-consuming, subjective, and prone to missing qualified candidates who may not use the exact right keywords in their resumes.

**Inarva-SkillZ-AI** addresses this by:

1.  **Automating Resume Screening**: Providing an instant, unbiased analysis of a candidate's resume against a job description.
2.  **Delivering Actionable Feedback**: Offering candidates a clear understanding of their strengths and weaknesses for a specific role through a **skill match score** and **gap analysis**.
3.  **Improving Candidate Experience**: Empowering job seekers to tailor their resumes and focus on acquiring the skills they need to land their dream job.

---

## 2. Overall Architecture (RAG Flow)

The application leverages a RAG (Retrieval-Augmented Generation) architecture to provide an accurate and context-aware analysis.

1.  **User Interface**: A user-friendly interface built with **React** and **Vite** allows users to sign up, log in, and upload their resume (in PDF format) along with the target job description.

2.  **Document Processing**: The uploaded PDF resume is parsed to extract the raw text content.

3.  **AI-Powered Analysis (The Core RAG Process)**:
    *   **Vectorization**: The text from both the **resume** and the **job description** is sent to an AI service to be converted into numerical representations (vector embeddings).
    *   **Augmented Prompt Generation**: A carefully crafted prompt is created, instructing a Large Language Model (LLM) to act as an expert recruiter. The prompt includes the text from the resume and the job description, and asks the model to perform three key tasks:
        1.  Calculate a **skill match percentage**.
        2.  Identify the **skills that match**.
        3.  Perform a **gap analysis** to find the skills that are present in the job description but missing from the resume.
    *   **LLM Inference**: The augmented prompt is sent to the LLM, which processes the information and generates a structured response in JSON format.

4.  **Displaying Results**: The JSON response is parsed and displayed to the user in a clear, easy-to-understand format, showing the match score and the detailed skill analysis.

---

## 3. AI Services and Models Used

-   **Frontend**: React, Vite, TypeScript, Shadcn/UI, Tailwind CSS
-   **Backend & Authentication**: Supabase (for user management and OTP-based sign-in).
-   **Large Language Model (LLM)**: The core generative model responsible for the analysis and generation of the skill gap report. (*You can specify the model here, e.g., OpenAI's GPT-4, Google's Gemini, etc.*)
-   **PDF Parsing Library**: `pdfjs-dist` is used on the client-side to extract text from the uploaded resume.

---

## 4. Step-by-Step Setup Instructions

Follow these instructions to get the project running on your local machine.

### Prerequisites

-   Node.js (v18 or later)
-   npm (or a similar package manager)
-   A Supabase account

### 1. Clone the Repository

```bash
git clone https://github.com/RahulRaja-14/Inarva-SkillZ-AI.git
cd Inarva-SkillZ-AI
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Supabase

1.  Create a new project on the [Supabase Dashboard](https://app.supabase.com/).
2.  Navigate to **Project Settings > API** to find your **Project URL** and **`anon` public key**.

### 4. Configure Environment Variables

Create a `.env.local` file in the project root and add your Supabase keys:

```
VITE_SUPABASE_URL=YOUR_SUPABASE_PROJECT_URL
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_PUBLIC_KEY
```

**Important**: Remember to configure the **Magic Link** email template in your Supabase Authentication settings to send a one-time password (OTP) instead of a link, as we discussed.

### 5. Run the Application

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.
