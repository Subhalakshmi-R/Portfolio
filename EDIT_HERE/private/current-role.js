// PRIVATE: your current role. Hidden while privacy.hideCurrentRole is true in EDIT_HERE/portfolio-data.js.
// After editing this file or flipping that flag, run: node tools/export-rag-content.cjs
//
// proofPoints[0] replaces the public "at a glance" line; the rest are added after it.
(function (root) {
  var ROLE = {
    "experience": {
      "logo": "EDIT_HERE/private/penske-logo.png",
      "alt": "Penske logo",
      "company": "Penske",
      "meta": "Data Analyst",
      "dates": "Oct 2026 - Present",
      "location": "Reading, PA",
      "summary": "Subha runs diagnostic analyses to find what's going wrong, researches new questions and approaches, and builds Qlik dashboards that support decision-making in transportation, pulling data from Amazon S3, IBM i, and Snowflake, querying S3 data with SQL in AWS Athena, and using SageMaker for Python-based data preparation and analysis, while ramping up quickly in a new domain.",
      "startDate": "2026-10",
      "countForExperience": true,
      "points": [
        {
          "title": "New lane, full throttle:",
          "body": "Shifted into transportation analytics and keep tuning my learning MPG, so every mile of data delivers more insight per gallon."
        },
        {
          "title": "Merging lanes:",
          "body": "Combine data from Amazon S3, IBM i, and Snowflake into a single view in Qlik, using SQL in AWS Athena and Python on SageMaker along the way."
        },
        {
          "title": "Decisions with a full tank:",
          "body": "Turn fleet and operations data into clear analysis that keeps decision-making moving in the right direction."
        }
      ]
    },
    "heroNote": "Today at Penske, I'm in a new lane, steering transportation data into clear analysis and Qlik dashboards.",
    "recruiterSummary": "Subhalakshmi Ramasundaram is a Data Analyst at Penske and an AI & automation builder with 4+ years across analytics, enterprise engineering, and automation. She works across SQL, Qlik, Power BI, Python, PySpark, AWS (S3, Athena, SageMaker), Snowflake, and IBM i, and pairs that toolkit with clear stakeholder communication to turn ambiguous business questions into decision-ready analysis.",
    "recruiterAnswer": "Subhalakshmi Ramasundaram is currently a Data Analyst at Penske, running diagnostic analyses to find what's going wrong, researching the questions behind it, and building Qlik dashboards, on data from Amazon S3, IBM i, and Snowflake queried with SQL in AWS Athena and prepared in Python on SageMaker. She brings 4+ years across analytics, engineering, and automation, a 4.0 MS in Information Systems, and Microsoft DP-800 and DP-600 certifications. Earlier, she was promoted within one year at Verizon and owned a deployment automation tool, and at Mondre Energy she used Power BI and Python to make billing, cost, and usage data decision-ready.",
    "proofPoints": [
      "Subha's profile at a glance: 3 companies (Penske, Mondre Energy, Verizon), 7 projects, 35 skills across 5 categories, 4 certifications (DP-800, DP-600, Pega CSSA, Pega CSA), 4 awards, and 6 leadership roles.",
      "Currently a Data Analyst at Penske (Reading, PA) since Oct 2026, where she runs diagnostic analyses to find what's going wrong, researches new questions and approaches, and builds Qlik dashboards for transportation decision-making, pulling data from Amazon S3, IBM i, and Snowflake, querying S3 data with SQL in AWS Athena, and using SageMaker for Python-based data preparation and analysis."
    ],
    "roleFit": {
      "Data Analyst": "Strong fit: she is currently a Data Analyst at Penske running diagnostic analyses, doing research, and building Qlik dashboards on Amazon S3, IBM i, and Snowflake data queried with SQL in AWS Athena, previously built Power BI and Python analysis at Mondre Energy, and holds DP-800 and DP-600 certifications, with SQL and Excel in her core skill set.",
      "AI & Automation": "Strong fit through ownership of a deployment automation tool at Verizon, ML experimentation, PySpark modeling, Python work on AWS SageMaker at Penske, the DP-800 SQL AI Developer certification, and building Tyla, a working RAG assistant."
    },
    "skillContext": {
      "SQL": "SQL is part of Subha's core toolkit: at Penske she writes SQL in AWS Athena to query data stored in Amazon S3, and works with Snowflake and IBM i data. She also holds the Microsoft DP-800 SQL AI Developer Associate certification.",
      "Qlik": "Subha builds Qlik dashboards as a Data Analyst at Penske, pulling data from Amazon S3, IBM i, and Snowflake, querying S3 data with SQL in AWS Athena, and using SageMaker for Python-based data preparation and analysis.",
      "Dashboard Development": "Subha builds Qlik dashboards at Penske, alongside the diagnostic analysis and research behind them, and built Power BI dashboards at Mondre Energy.",
      "AWS": "At Penske, Subha uses AWS across the analytics workflow: Amazon S3 stores the data, AWS Athena is the serverless SQL query engine she uses to query it, and SageMaker is where she does Python-based data preparation and analysis before results feed Qlik dashboards.",
      "Snowflake": "At Penske, Snowflake is one of the data sources Subha pulls from, alongside Amazon S3 and IBM i, for her Qlik dashboards.",
      "AWS Athena": "At Penske, Subha uses AWS Athena as a serverless SQL query engine: it does not store data itself, it queries data sitting in Amazon S3, and those results feed her Qlik dashboards.",
      "SageMaker": "At Penske, Subha uses AWS SageMaker for Python work, such as deeper data preparation and analysis that goes beyond SQL, before results feed her Qlik dashboards.",
      "Amazon S3": "At Penske, Amazon S3 is one of the data sources Subha pulls from; she queries S3 data with SQL in AWS Athena.",
      "IBM i": "At Penske, IBM i is one of the source systems Subha pulls data from, alongside Amazon S3 and Snowflake, for her Qlik dashboards."
    },
    "quickPrompts": [
      "What does Subha do at Penske?",
      "How does Subha use Qlik, SQL, and AWS?",
      "Why should a recruiter interview Subha?",
      "Which projects best match a data analyst role?"
    ]
  };
  if (typeof module === "object" && module.exports) module.exports = ROLE;
  else root.PORTFOLIO_CURRENT_ROLE = ROLE;
})(typeof globalThis !== "undefined" ? globalThis : this);
