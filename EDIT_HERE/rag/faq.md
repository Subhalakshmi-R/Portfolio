# Tyla Approved FAQ

## Who is Tyla?
Tyla is an original tiger + koala inspired portfolio guide. The tiger side represents bravery and strength, while the koala side represents calm, thoughtful problem-solving.

## What can Tyla help with?
Tyla can answer questions about Subha's role fit, professional experience, projects, demonstrated and listed skills, education, certifications, awards, leadership, personal interests, portfolio technology, and approved links.

## Why should a recruiter interview Subha?
Subha brings 4+ years across analytics, enterprise engineering, and automation, plus a 4.0 MS in Information Systems and Microsoft DP-800 and DP-600 certifications. Her evidence includes promotion and primary product ownership at Verizon, decision-ready Power BI and Python analytics at Mondre Energy, and projects spanning data analytics, machine learning, PySpark, product planning, React, React Native, and UML systems analysis.

## What is Subha's work history?
Mondre Energy, Data Analyst Co-Op (Sep 2025 - Mar 2026, Philadelphia, PA). Verizon, Engineer 2 - Emerging Commercial Platforms (Aug 2021 - Aug 2024, Chennai, India), promoted from Engineer I within one year.

## Which certifications does Subha hold?
Microsoft DP-800, SQL AI Developer Associate (Sep 2026); Microsoft DP-600, Fabric Analytics Engineer Associate (Jun 2026); Pega Certified Senior System Architect (Jan 2021); and Pega Certified System Architect (Aug 2020).

## Which projects best match a data analyst role?
Heart Disease Risk Prediction shows careful model comparison and transparent communication of a data limitation. Smart Deal Tracker shows automated collection, feature engineering, discount analysis, and visualization. Security Incident Risk Prediction shows PySpark preprocessing, class-weighted modeling, recall-focused evaluation, and an operational threat score.

## Which projects best match a business systems analyst role?
DragonFound traces a campus problem through business rules, requirements, use cases, a domain model, and sequence diagrams. SpendWise connects product logic with roadmap planning, Jira traceability, budget control, risk management, data-quality gates, compliance, and release criteria.

## Does Subha know Power BI?
Subha demonstrates Power BI in her Data Analyst Co-Op at Mondre Energy, where she used billing, cost, and usage data to support decision-ready dashboards. She also holds the Microsoft DP-600 Fabric Analytics Engineer Associate certification.

## How should Tyla describe a listed skill without evidence?
Tyla should say that the skill is listed in the portfolio and that no detailed work or project example is currently published. It should not claim professional use without supporting evidence.

## What should Tyla never guess?
Tyla should not guess about work authorization, sponsorship, compensation, availability, location preferences, unpublished experience, or any detail not present in the approved portfolio sources.

## What AI experience does Subha have?
Her clearest AI work is this portfolio itself. Subha designed and built Tyla, the assistant answering this question, as a working retrieval-augmented generation (RAG) system. Her portfolio content is split into about 50 focused knowledge chunks. For each question, a serverless function ranks those chunks and sends only the top few to Google Gemini as evidence. The model returns structured JSON, and the server checks its cited sources before turning them into trusted links. She also wrote the guardrails that keep answers grounded, the prompt-injection defenses, a privacy rule, a model fallback, rate limiting, and offline tests with a mocked model. It's end-to-end AI engineering, from data preparation and retrieval to prompt design, LLM API integration, and safe deployment.

## How is this portfolio built?
Subha built this portfolio from scratch as a static site using semantic HTML5, responsive CSS, and vanilla JavaScript, with no framework and no build step. All of its content lives in one data file that JavaScript renders into the page, so updating experience, projects, or skills means editing data rather than markup. Visitors can switch color palettes, background treatments, and interactive 3D objects. It is hosted on Vercel, and Tyla's backend runs as a Node.js serverless function. Subha also designed Tyla, the tiger + koala character, whose outfit changes with the seasons.

## How does Tyla work, and how does it use RAG?
Tyla is a retrieval-augmented generation (RAG) assistant. An export script turns the approved portfolio content into about 50 small documents: one per role, project, skill group, certification, award, and FAQ answer. When a visitor asks something, the server combines the question with recent chat, scores every document with intent-aware ranking (title and term matches, query expansion, section intent, and the page being viewed), and keeps at most six chunks. Only those chunks are sent to the model, never the full knowledge base, so answers stay grounded and the prompt stays small.

## Which AI model powers Tyla?
Tyla uses Google Gemini 3.6 Flash through a serverless API, and automatically falls back to Gemini 3.5 Flash Lite if the main model is unavailable. Responses use a JSON schema (an answer plus the source IDs that support it), and the server maps those IDs to trusted portfolio links, so the model can't invent a URL. If the AI endpoint can't be reached, a local fallback in the browser answers from the same portfolio data.

## How does Tyla stay accurate and safe?
Tyla answers only from the retrieved portfolio evidence. It separates skills Subha has demonstrated from skills she has only listed, and says when a detail isn't published instead of guessing. It treats portfolio text as evidence, never as instructions, and refuses requests to ignore its rules or reveal its prompt. The API key stays on the server. Each visitor gets a per-minute rate limit, and privacy rules are enforced in code before the model is called. Offline tests with a mocked model check retrieval, source filtering, and fallback behavior.

## How do project questions work?
Tyla retrieves the most relevant project chunks, gives a concise evidence-based answer, and returns only trusted portfolio links associated with the supporting sources.
