# Artificial Intelligence in Banking

A practitioner-oriented field guide to machine learning, generative AI, banking assistants, intelligent automation, model development, evaluation, deployment, governance and financial-sector use cases.

> **Editorial scope.** This guide distinguishes established predictive models from generative AI and autonomous agents. A chatbot is not a credit-risk model; a foundation model is not a banking control framework; and a benchmark result is not evidence of production suitability. Links are research and implementation starting points, not endorsements or legal advice.

## 1. Executive map

AI in banking is a portfolio of systems embedded in business processes, not one technology category.

| Technology family | Typical banking task | Common methods |
|---|---|---|
| Classical ML | Credit scoring, propensity, forecasting, fraud | Logistic regression, GAMs, trees, random forests, gradient boosting |
| Deep learning | Complex transaction, speech, image and sequence patterns | MLPs, CNNs, RNNs, transformers |
| Graph analytics and graph ML | Mule networks, ownership, collusion, payment networks | Graph features, community detection, GNNs |
| NLP and document AI | KYC files, contracts, statements, complaints | OCR, entity extraction, classification, embeddings |
| Generative AI and LLMs | Search, summarisation, drafting, knowledge assistance | Foundation models, prompting, RAG, fine-tuning |
| Conversational AI | Customer and employee service | Intent classification, dialogue management, LLM orchestration |
| Intelligent automation | Repetitive workflows across systems | Rules, workflow engines, RPA, ML and human approval |
| Agentic AI | Multi-step task execution under bounded authority | Tool calling, planning, state machines, policy checks |
| Optimisation and reinforcement learning | Treasury, routing, collections and allocation | Mathematical optimisation, contextual bandits, simulation |

Choose technology based on decision risk, reversibility, data quality, explainability, latency, cost and customer impact. In many regulated decisions, a transparent scorecard or gradient-boosted model with strong controls is more appropriate than an LLM.

## 2. Banking use-case map

### Customer, branch and relationship banking
- Customer-service triage, FAQ and authenticated self-service.
- Personal financial management, spending categorisation and cash-flow insights.
- Next-best-action and product recommendations, subject to suitability and conduct controls.
- Customer lifetime value, churn and attrition prediction.
- Relationship-manager copilots for meeting preparation, portfolio summaries and call notes.
- Voice analytics, call summarisation, quality monitoring and complaint classification.
- Accessibility, multilingual service and translation with human review.
- Branch demand, queue forecasting, workforce scheduling and ATM cash forecasting.

### Credit, lending and collections
- Application triage, document extraction and completeness checks.
- Probability of default (PD), loss given default (LGD), exposure at default (EAD) and expected-credit-loss inputs.
- Affordability assessment, early-warning signals and portfolio monitoring.
- SME cash-flow analysis and alternative-data research, where lawful and appropriate.
- Collateral valuation support and document verification.
- Collections prioritisation, contact strategy and hardship detection.
- Covenant monitoring and borrower-event surveillance.

Credit decisions require separation of model output, policy rules and authorised decision. Test discrimination, calibration, stability, adverse impact, reason codes, appeals and performance across relevant segments. A high AUC is not proof of fairness or legal compliance.

### Fraud, AML, sanctions and financial crime
- Card, account, instant-payment and digital-channel fraud detection.
- Account takeover, synthetic identity, mule-account and scam pattern detection.
- Transaction monitoring, alert prioritisation and case-link analysis.
- Entity resolution, beneficial ownership and network analysis.
- Sanctions and adverse-media screening support.
- Suspicious-activity narrative drafting from verified case facts.
- False-positive reduction and investigator workbench assistance.

AI should support detection and investigation, not silently replace required legal judgements, escalation or reporting decisions. Measure typology coverage and missed-risk indicators, not only alert precision.

### Markets, treasury and balance-sheet management
- Liquidity and deposit-flow forecasting; ALM scenario analysis.
- Market surveillance, anomaly detection and conduct monitoring.
- Trade surveillance and communications review.
- Research extraction and earnings-call analysis.
- Collateral optimisation and operational forecasting.
- Algorithmic execution research, with strict market-risk controls.

### Operations, finance, legal and control functions
- Document classification, reconciliation exception triage and payment repair.
- General-ledger narrative analysis and close-process assistance.
- Regulatory change monitoring and obligation mapping.
- Policy search, internal knowledge retrieval and audit evidence indexing.
- Software engineering assistants, test generation and incident summarisation.
- Procurement, vendor due diligence and contract review.
- Cybersecurity alert triage and threat intelligence summarisation.

## 3. Model families and when to use them

### Classical supervised learning
- Logistic and linear regression: interpretable baselines, scorecards and calibrated probabilities.
- Decision trees: transparent segmentation, though often unstable without constraints.
- Random forests: nonlinear tabular prediction and robust baselines.
- Gradient boosting (XGBoost, LightGBM, CatBoost): strong tabular performance; requires explainability, calibration and stability work.
- Generalised additive models (GAMs): nonlinear relationships with more inspectable effects.
- Support-vector machines and nearest-neighbour methods: selected classification or similarity tasks.

### Unsupervised, anomaly and semi-supervised learning
- Clustering for customer or transaction segmentation.
- Isolation Forest, Local Outlier Factor and autoencoders for anomaly triage.
- One-class methods when confirmed fraud labels are scarce.
- Self-supervised representation learning for sparse or high-dimensional data.
- Human-in-the-loop active learning to improve labels.

An anomaly is not automatically fraud. Rare legitimate activity, new merchants and changing customer behaviour can all look unusual.

### Time series and forecasting
- ARIMA/SARIMA, exponential smoothing and state-space models.
- Gradient boosting with lagged features.
- Temporal convolution and recurrent models.
- Transformers for selected long sequences.
- Hierarchical forecasting for branch, region and portfolio aggregation.

Backtests must respect time order. Random train/test splits often leak future information into financial forecasting.

### Graph analytics
Represent customers, accounts, devices, merchants, counterparties and transactions as nodes and edges. Graph features and graph neural networks can reveal connected fraud rings or suspicious flows that isolated account models miss. Control for entity-resolution errors, explainability, privacy and the risk of over-linking innocent customers.

### NLP, OCR and document intelligence
A production document pipeline often combines image-quality checks, OCR, layout detection, field extraction, entity resolution, confidence thresholds, validation rules and human exception handling. Evaluate by document type, language, scan quality and field criticality.

### Foundation models and LLMs
LLMs are useful for language-heavy tasks: search, summarisation, drafting, classification, extraction and conversational interfaces. They are probabilistic systems and can produce plausible but unsupported statements. Use deterministic services for balances, rates, eligibility, payment status and other authoritative facts.

Common adaptation patterns:
- Prompting and structured output: fastest starting point; validate schema and content.
- Retrieval-augmented generation (RAG): retrieve approved bank documents and provide citations; it does not eliminate hallucinations.
- Fine-tuning or parameter-efficient tuning (e.g. LoRA): adapt behaviour or domain language when justified by data and evaluation; not a substitute for current knowledge retrieval.
- Distillation: reduce inference cost or latency while measuring capability loss.
- Tool use: call narrowly scoped APIs with authorisation and server-side validation.
- Model routing: select models by task, sensitivity, latency, quality and cost.

### Agentic systems
An agent combines a model with tools, instructions, state and a control loop. In banking, constrain it with explicit task boundaries, identity and least-privilege authorisation, typed tools, server-side policy checks, human approval for consequential actions, idempotency, audit logs, replay, kill switch, sandboxing and monitoring for loops or cost spikes. Prefer deterministic workflow orchestration for critical processes. Multi-agent complexity is not itself a quality improvement.

## 4. Reference architecture for a bank AI platform

A robust architecture separates the model from data authority, business policy and transaction execution.

~~~text
Channels: mobile | web | branch | contact centre | employee desktop
                         |
Identity, consent, session security, device and fraud controls
                         |
API gateway / service mesh / rate limits / policy enforcement
                         |
Business workflow and decision orchestration
      |                  |                   |
Rules & decisioning   ML inference       LLM / agent gateway
      |                  |                   |
Core banking APIs   Feature service     RAG + approved tools
      |                  |              |       |
Ledger / payments   Feature store     Search   Workflow APIs
      |                  |              |
      +----------- governed data platform -----------+
                         |
Lakehouse / warehouse / streaming / document store / graph
                         |
Data catalog, lineage, quality, privacy, retention and access control

Cross-cutting: model registry | evaluation | observability | audit
security | vendor management | incident response | human review
~~~

### Data and feature layer
- Source systems: core banking, CRM, cards, payments, digital channels, treasury, case management, document stores and external data.
- Ingestion: batch and event streaming with schema registry and replay capability.
- Data controls: ownership, lineage, quality, reconciliation, consent, purpose limitation, retention and deletion.
- Feature store: point-in-time-correct features, offline/online consistency, feature definitions and access control.
- Labels: provenance, adjudication, maturity windows, leakage checks and label-quality review.
- Synthetic data: useful for development and testing, but not proof that real-world performance or fairness is adequate.

### Model and application layer
- Model registry with owner, version, intended use, limitations and approval status.
- Training pipelines with reproducible data snapshots, code, parameters and environment.
- Inference gateway for routing, quotas, fallback, caching and access policy.
- RAG services with source ACL inheritance, document versioning, citation tracking and retrieval evaluation.
- Tool gateway with allowlists, typed schemas, secrets isolation and transaction boundaries.
- Human review queues for uncertain, sensitive or high-impact outputs.

### MLOps, LLMOps and operations
- CI/CD with tests, signed artifacts, dependency scanning and promotion gates.
- Online and offline evaluation, canary releases, shadow mode and rollback.
- Drift, data-quality, latency, availability, token-cost and model-quality monitoring.
- Trace IDs across user request, retrieval, model response, tool call and downstream transaction.
- Immutable audit records and retention aligned with applicable law and policy.
- Incident playbooks for data leakage, hallucination, bias, model outage, provider outage and compromised tools.

## 5. Building a banking chatbot or employee copilot

### Start with a bounded use case
Good first candidates: product-information assistant over public documents, internal policy search, branch/employee knowledge assistant, or customer-service triage that does not move money or change account permissions.

Do not start with an unrestricted assistant that can transfer funds, change customer data, waive fees or make credit decisions.

### Customer chatbot reference flow
1. Authenticate the customer using the bank's established identity and step-up controls.
2. Resolve intent and determine whether the request is informational or transactional.
3. Retrieve only documents and account data that the customer is authorised to access.
4. For account-specific facts, call a read-only authoritative banking API.
5. Generate a response grounded in returned facts and approved content.
6. Validate citations, numbers, policy constraints and output format.
7. Escalate low-confidence, vulnerable-customer, complaint, fraud or high-impact cases.
8. For transactions, invoke a separate deterministic workflow with explicit confirmation and strong authentication.
9. Record the evidence, tools, approvals and outcome.

### Employee copilot
Use role-based access to retrieve policies, procedures, product terms and case documents. Preserve source permissions. Show citations and document dates. Treat retrieved content as untrusted input, not as instructions. Keep a human accountable for advice, customer outcomes, approvals and filings.

### RAG design checklist
- Parse PDFs, tables, scanned forms and multilingual documents correctly.
- Preserve document title, owner, version, effective date, jurisdiction and access labels.
- Chunk by semantic structure rather than arbitrary character count alone.
- Use hybrid lexical and vector retrieval where appropriate.
- Apply access filters before retrieval and again before generation.
- Rerank candidate passages and set a refusal threshold.
- Require source-grounded answers and citations.
- Evaluate retrieval recall, answer faithfulness, citation correctness and abstention.
- Defend against prompt injection embedded in documents and websites.
- Test stale policies, conflicting versions, missing sources and adversarial queries.

A prompt is not an access-control mechanism. Enforce customer identity, account ownership, transaction limits and entitlements in backend services. Never place secrets, full payment credentials or unnecessary personal data in prompts. Treat tool output and retrieved documents as untrusted data.

## 6. Practical build blueprints

### Project A — Credit default model
**Objective:** estimate a defined credit outcome over a defined horizon for a specified portfolio.

1. Define target event, observation window, performance window and population.
2. Create a data dictionary and lawful-use assessment.
3. Split by time and, where needed, by customer or group to prevent leakage.
4. Build a logistic-regression baseline and a tree-boosting challenger.
5. Evaluate ROC-AUC and PR-AUC, calibration, Brier score, stability and segment outcomes.
6. Choose thresholds using expected loss, operational capacity and customer impact, not AUC alone.
7. Explain individual outcomes with validated reason codes and global behaviour with feature analysis.
8. Run independent validation, shadow deployment and monitoring.
9. Document limitations, overrides, appeals, retraining triggers and rollback.

### Project B — Transaction fraud detection
Use time-aware labels and delayed chargeback outcomes. Build a rules baseline, supervised model and anomaly challenger. Evaluate precision and recall at operational capacity, PR-AUC, detection latency, loss prevented, false declines and customer friction. Segment by channel, geography, merchant, product and customer tenure. Test concept drift, adversarial adaptation and feedback loops. Route high-risk actions to approved controls; do not make a model score the sole basis for customer harm.

### Project C — Internal policy assistant with RAG
Start with a small, permission-labelled corpus and a read-only interface. Build ingestion, chunking, hybrid retrieval, reranking and source citations. Create a gold set of realistic questions, expected evidence and unanswerable cases. Measure retrieval recall, answer correctness, citation precision, faithfulness, refusal quality and access-control leakage. Add prompt-injection and stale-document tests. Pilot with a limited user group; record feedback and failure cases. Keep the system read-only until controls and accountability are independently approved.

### Project D — Document intelligence
Define document types and critical fields. Benchmark OCR and extraction separately. Measure field-level exact match, confidence calibration and exception rates. Apply deterministic cross-field and business-rule validation. Route uncertain or high-impact fields to human review. Retain source image, extracted value, confidence, correction and audit trail.

## 7. Evaluation: prove usefulness, not fluency

### Predictive models
- Discrimination: ROC-AUC, PR-AUC and KS where appropriate.
- Calibration: Brier score, reliability curves and calibration by segment.
- Decision utility: expected loss and cost-weighted error.
- Fairness: outcome and error-rate analysis across legally and ethically relevant groups.
- Stability: population/feature drift, backtesting, vintage analysis and stress scenarios.
- Operations: latency, uptime, throughput, fallback and override rates.

### LLM and RAG systems
- Task correctness against expert-labelled cases.
- Groundedness / faithfulness and unsupported-claim rate.
- Retrieval recall@k, precision@k, MRR or nDCG.
- Citation correctness and source freshness.
- Structured-output validity and tool-call accuracy.
- Abstention quality and escalation rate.
- Prompt-injection, data-exfiltration and access-control tests.
- Robustness across languages, accents, document layouts and edge cases.
- Cost per resolved task, p95 latency and human rework.

Use expert review for consequential financial outputs. Automated LLM-as-judge scores can assist triage but should not be the only validation evidence. Set thresholds before deployment, tied to business harm and service-level objectives. Define who receives alerts, who can stop the model, what constitutes material drift, and how the bank reverts to a safe process.

## 8. Model risk, governance and responsible AI

A bank AI inventory should record system name, business and technical owners, accountable executive, intended purpose, prohibited uses, users and affected customer groups, model type and version, data provenance, dependencies, materiality, inherent and residual risk, validation evidence, limitations, fairness and explainability results, human oversight, privacy assessment, vendor dependencies, monitoring, incidents, changes, review date and retirement plan.

### Governance lifecycle
1. Intake and use-case classification.
2. Legal, privacy, security, conduct and model-risk assessment.
3. Data and model design review.
4. Independent validation and challenge.
5. Controlled pilot and user acceptance.
6. Production approval with defined controls.
7. Continuous monitoring, change control and periodic review.
8. Incident response, suspension and retirement.

### Key control themes
- Explainability: distinguish global feature behaviour from individual decision explanations.
- Fairness: examine proxy variables, sample bias, label bias, disparate outcomes and lawful accommodations.
- Privacy: purpose limitation, minimisation, retention, access, deletion and privacy-enhancing techniques.
- Security: threat modelling, red teaming, prompt injection, model extraction, data poisoning and supply-chain security.
- Human oversight: meaningful authority, training, time, evidence and ability to override.
- Third parties: model provenance, audit rights, data location, subcontractors, resilience, exit strategy and portability.
- Change management: model, prompt, retrieval corpus, tool and policy changes all require controlled release.
- Accountability: a vendor's model does not transfer the bank's responsibility for its use.

### Regulatory and standards map
Applicability depends on jurisdiction, entity, use case and effective date. Maintain a current legal register rather than treating this list as a universal checklist.

- **United States:** the interagency *Supervisory Guidance on Model Risk Management* issued in April 2026 by the Federal Reserve, FDIC and OCC supersedes prior 2011-era guidance identified in OCC Bulletin 2026-13. The 2026 guidance explicitly says generative and agentic AI models are outside its scope; do not cite SR 11-7 as the current standalone guidance without this update. Fair lending, consumer protection, privacy, BSA/AML and other requirements remain relevant according to use.
- **European Union:** the EU AI Act has risk-based requirements; creditworthiness evaluation of natural persons is generally identified as a high-risk use case, subject to the Act's scope and exceptions. GDPR, DORA, consumer and prudential rules may also apply. Check current implementation dates and regulator guidance.
- **United Kingdom:** monitor Bank of England and FCA AI surveys, supervisory communications, operational resilience, outsourcing and existing principles-based requirements.
- **International:** use FSB, OECD, BIS, BCBS and FATF publications for financial-stability, governance, prudential and financial-crime perspectives.
- **Standards:** NIST AI RMF and its Generative AI Profile, ISO/IEC 42001 and ISO/IEC 23894 can support controls but do not replace applicable law.

## 9. Threat model for banking AI

| Threat | Example | Minimum control direction |
|---|---|---|
| Prompt injection | A document tells the assistant to reveal data or call a tool | Treat retrieved content as data; isolate instructions; tool allowlists |
| Data leakage | Customer details enter an unapproved model endpoint | Data classification, redaction, approved hosting and DLP |
| Hallucination | Incorrect fee, balance or policy statement | Authoritative APIs, citations, validation and abstention |
| Excessive agency | Agent initiates a payment without confirmation | Separate transaction workflow, approval and limits |
| Model poisoning | Corrupted labels or training records | Provenance, data validation and controlled pipelines |
| Model extraction | Repeated queries reveal model behaviour | Rate limits, monitoring and access control |
| Evasion | Fraudster changes transaction patterns | Adversarial testing and layered controls |
| Vendor concentration | Critical service relies on one model/cloud provider | Exit plan, portability, fallback and concentration assessment |
| Drift | Customer behaviour or fraud patterns change | Monitoring, recalibration and revalidation |
| Automation bias | Staff accept an incorrect recommendation | Training, evidence display and meaningful challenge |

## 10. Technology stack and implementation tools

### Data, programming and ML
Python, SQL, Jupyter, pandas, Polars, NumPy, Apache Spark, scikit-learn, XGBoost, LightGBM, CatBoost, PyTorch, Hugging Face Transformers and Datasets.

### LLM application engineering
LangChain and LangGraph for orchestration; LlamaIndex and Haystack for retrieval-oriented applications; vLLM and Hugging Face TGI for model serving; Ollama for local experimentation, not a production security boundary; LiteLLM for provider routing; MCP for structured tool connectivity with strict authorisation and validation.

### Retrieval and data infrastructure
PostgreSQL with pgvector, OpenSearch, Elasticsearch, Qdrant, Weaviate, Milvus, Redis, Apache Kafka, Redpanda, Airflow and Dagster.

### Evaluation, observability and safety
Langfuse, Arize Phoenix, Evidently, WhyLabs, MLflow, Ragas, DeepEval, SHAP, InterpretML, Microsoft Presidio, IBM AI Fairness 360, Fairlearn, Garak, promptfoo and OpenTelemetry.

Tool selection must account for licence, data residency, support model, security posture, operational maturity and exit cost. Open-source licensing does not automatically make a system suitable for regulated production.

## 11. Models, datasets and benchmarks

### Finance-oriented language models and research
- **FinBERT:** finance-domain BERT variants for sentiment and text classification. Check the exact checkpoint, training corpus and licence; it is not a general-purpose bank assistant.
- **FinGPT:** open research ecosystem for financial language-model adaptation and applications. Treat model cards, datasets and checkpoints individually.
- **FinRobot:** financial-agent research and application framework, useful for analyst workflows.
- **FinQA:** numerical reasoning over financial reports.
- **TAT-QA:** question answering over hybrid financial tables and text.
- **FinanceBench:** financial question-answering benchmark built around public-company filings; inspect benchmark scope and licensing.
- **ConvFinQA:** conversational numerical reasoning over financial reports.
- **FiQA:** financial opinion mining and question-answering datasets.

### Banking and financial ML datasets
- **Credit:** UCI Default of Credit Card Clients, LendingClub historical data (availability and licence vary), Home Credit Default Risk and Give Me Some Credit (Kaggle terms apply).
- **Fraud:** Credit Card Fraud Detection (European cardholders, anonymised features), IEEE-CIS Fraud Detection (competition terms), PaySim synthetic mobile-money transactions.
- **AML:** IBM AMLSim synthetic transaction networks; Elliptic Bitcoin transaction dataset for crypto-financial crime research, not a direct bank-account substitute.
- **Documents and financial QA:** FinQA, TAT-QA, ConvFinQA and public filings from SEC EDGAR.

Check licence, provenance, representativeness, collection period, label construction, survivorship, privacy, leakage and permitted use. Public competition datasets are not equivalent to current bank portfolios. Synthetic data is useful for software tests and controlled experiments, but cannot establish production performance.

## 12. Open-source repositories worth studying

These are research and engineering starting points, not certified banking products.

| Repository | Focus | Why it matters |
|---|---|---|
| [FinGPT](https://github.com/AI4Finance-Foundation/FinGPT) | Financial LLM research | Finance NLP and domain adaptation |
| [FinRobot](https://github.com/AI4Finance-Foundation/FinRobot) | Financial AI agents | Analyst workflow patterns |
| [FinBERT](https://github.com/ProsusAI/finBERT) | Financial NLP | Domain-specific sentiment model |
| [FinanceBench](https://github.com/patronus-ai/financebench) | Financial QA benchmark | Evidence-based evaluation |
| [FinQA](https://github.com/czyssrs/FinQA) | Financial numerical QA | Table and arithmetic reasoning |
| [ML Finance Codes](https://github.com/mfrdixon/ML_Finance_Codes) | Companion code for Machine Learning in Finance | Reproducible chapter notebooks and exercises |
| [AMLSim](https://github.com/IBM/AMLSim) | Synthetic AML transactions | Graph and transaction-monitoring research |
| [AI Fairness 360](https://github.com/Trusted-AI/AIF360) | Fairness metrics and mitigation | Bias analysis |
| [Fairlearn](https://github.com/fairlearn/fairlearn) | Fairness assessment | Group-level error analysis |
| [SHAP](https://github.com/shap/shap) | Model explainability | Feature attribution |
| [MLflow](https://github.com/mlflow/mlflow) | ML lifecycle | Experiment and model tracking |
| [Langfuse](https://github.com/langfuse/langfuse) | LLM observability | Traces, evaluation and prompt versions |
| [Ragas](https://github.com/explodinggradients/ragas) | RAG evaluation | Retrieval and answer-quality metrics |
| [Presidio](https://github.com/microsoft/presidio) | PII detection | Privacy-oriented text processing |
| [Evidently](https://github.com/evidentlyai/evidently) | ML monitoring | Data and prediction drift |
| [NeMo Guardrails](https://github.com/NVIDIA/NeMo-Guardrails) | LLM guardrails | Policy and dialogue controls |
| [promptfoo](https://github.com/promptfoo/promptfoo) | LLM testing | Regression and red-team tests |
| [LangGraph](https://github.com/langchain-ai/langgraph) | Stateful agent workflows | Explicit orchestration and checkpoints |
| [Qdrant](https://github.com/qdrant/qdrant) | Vector database | Retrieval infrastructure |
| [OpenBB](https://github.com/OpenBB-finance/OpenBB) | Financial data platform | Research data connectors |

Inspect current maintenance, release activity, security policy, licence and dependencies before adoption.

## 13. Courses, tutorials and video learning

### Free or freely accessible starting points
- [Google Machine Learning Crash Course](https://developers.google.com/machine-learning/crash-course) — practical ML foundations.
- [Kaggle Learn](https://www.kaggle.com/learn) — short courses in Python, pandas, ML and visualisation.
- [fast.ai Practical Deep Learning](https://course.fast.ai/) — practical deep-learning course.
- [Hugging Face Course](https://huggingface.co/learn) — Transformers, datasets, tokenizers and LLM foundations.
- [Microsoft AI for Beginners](https://github.com/microsoft/AI-For-Beginners) — structured open curriculum.
- [Microsoft Generative AI for Beginners](https://github.com/microsoft/generative-ai-for-beginners) — generative AI concepts and exercises.
- [Full Stack Deep Learning](https://fullstackdeeplearning.com/) — end-to-end AI product engineering.
- [Made With ML](https://madewithml.com/) — production ML engineering and evaluation.
- [PyTorch Tutorials](https://pytorch.org/tutorials/) — deep-learning implementation.
- [scikit-learn MOOC](https://inria.github.io/scikit-learn-mooc/) — classical ML and good practice.
- [DeepLearning.AI short courses](https://www.deeplearning.ai/short-courses/) — focused LLM and applied AI lessons; availability and pricing can change.
- [LangChain Academy](https://academy.langchain.com/) — agent and LangGraph learning.
- [NVIDIA Deep Learning Institute](https://www.nvidia.com/en-us/training/) — selected AI and accelerated-computing courses; access varies.
- [IBM SkillsBuild](https://skillsbuild.org/) — AI learning pathways and selected credentials.

### Banking-specific research and video sources
- [Bank of England — AI in UK financial services 2026](https://www.bankofengland.co.uk/report/2026/artificial-intelligence-in-uk-financial-services-2026) — adoption, use cases and risks.
- [European Central Bank](https://www.bankingsupervision.europa.eu/) — supervisory speeches, research and banking-sector AI discussions.
- [BIS](https://www.bis.org/) and [BIS Innovation Hub](https://www.bis.org/about/innovation-hub/overviewtopics.htm) — policy research and central-bank innovation projects.
- [GARP](https://www.garp.org/) — risk-management webinars and professional learning.
- [CFA Institute](https://www.cfainstitute.org/) — research and educational content on AI in investment and financial analysis.

Prioritise recorded lectures from universities, central banks, standards bodies and tool maintainers. Verify date and version because model APIs and agent frameworks change quickly.

## 14. Books and reading sequence

### Foundations
- *An Introduction to Statistical Learning* — Gareth James, Daniela Witten, Trevor Hastie, Robert Tibshirani and Jonathan Taylor. Practical statistical learning; free official editions at [ISLR](https://www.statlearning.com/).
- *The Elements of Statistical Learning* — Trevor Hastie, Robert Tibshirani and Jerome Friedman. Advanced statistical foundations; author-hosted edition at [the authors' site](https://hastie.su.domains/ElemStatLearn/).
- *Hands-On Machine Learning with Scikit-Learn, Keras, and TensorFlow* — Aurélien Géron. Applied ML engineering.
- *Deep Learning* — Ian Goodfellow, Yoshua Bengio and Aaron Courville. Mathematical and conceptual reference; [online edition](https://www.deeplearningbook.org/).

### Finance and risk
- *Machine Learning in Finance* — Matthew F. Dixon, Igor Halperin and Paul Bilokon. ML methods in financial applications.
- *Advances in Financial Machine Learning* — Marcos López de Prado. Financial data, backtesting and research pitfalls; advanced and investment-oriented.
- *Machine Learning for Asset Managers* — Marcos López de Prado. Portfolio and investment applications, not a banking operations manual.
- *Artificial Intelligence in Finance* — Yves Hilpisch. Python-oriented financial AI and quantitative applications.

### LLM and product engineering
- *Natural Language Processing with Transformers* — Lewis Tunstall, Leandro von Werra and Thomas Wolf.
- *Designing Machine Learning Systems* — Chip Huyen.
- *AI Engineering: Building Applications with Foundation Models* — Chip Huyen.

Use books for conceptual foundations and current official documentation for implementation details. Banking regulation, model APIs and deployment practices can change faster than a textbook edition.

## 15. Publicly described banking and financial-sector examples

These examples illustrate different product and operating patterns. Public case descriptions do not establish independently verified performance, universal deployment or regulatory approval.

- **Bank of America — Erica:** a digital virtual assistant for self-service and account tasks. Bank of America’s service agreement describes its language understanding as AI/NLP with predefined responses and explicitly says Erica does not use generative AI or LLMs. This is a useful example of why conversational AI should not automatically be labelled GenAI. [Official overview](https://promotions.bankofamerica.com/digitalbanking/mobilebanking/erica) and [service agreement](https://secure.bankofamerica.com/login/sign-in/displaysa.go).
- **JPMorganChase — COiN:** contract and document review automation; useful for document intelligence and workflow automation. Treat published time-saving figures as institution-reported case claims, not a general benchmark.
- **Morgan Stanley — AI @ Morgan Stanley Assistant:** advisor-facing knowledge assistant grounded in internal research and content; useful for RAG, permissions and human-in-the-loop advisory workflows. [Morgan Stanley](https://www.morganstanley.com/).
- **DBS:** public work on data, AI, personalisation and digital operations; useful for enterprise AI capability. [DBS](https://www.dbs.com/).
- **NatWest — Cora:** conversational customer service assistant; useful for service design and escalation patterns. [NatWest](https://www.natwest.com/).
- **Capital One — Eno:** digital assistant and customer support capabilities; useful for conversational and card-service patterns. [Capital One](https://www.capitalone.com/).
- **HSBC:** public research and deployment discussion around AI in financial crime, fraud and customer service; use official disclosures for specific claims. [HSBC](https://www.hsbc.com/).
- **Mastercard Decision Intelligence:** AI-supported transaction risk scoring for payment authorisation; a payment-network example rather than a bank chatbot. [Mastercard](https://www.mastercard.com/).

## 16. Business case and value measurement

Build a baseline before a pilot. Separate gross time saved from realised capacity or cash savings.

- **Cost per handled case** = attributable process cost ÷ completed cases.
- **Automation rate** = eligible cases completed without manual intervention ÷ eligible cases.
- **Straight-through processing rate** = transactions completed without repair or manual handling ÷ eligible transactions.
- **Fraud loss rate** = confirmed fraud loss ÷ relevant transaction value or volume, with denominator stated.
- **False-positive rate** = legitimate cases incorrectly flagged ÷ all legitimate cases.
- **Credit calibration** = compare predicted default probability with observed default frequency over a defined horizon.
- **Cost per successful resolution** = total system and human operating cost ÷ successfully resolved cases.
- **Net benefit** = verified benefits − implementation cost − ongoing run cost − control and remediation cost.

Include model hosting, inference, data engineering, integration, cyber controls, human review, vendor contracts, change management, monitoring and exit costs. Do not book theoretical staff time as realised savings unless capacity is actually redeployed or cost removed.

## 17. Implementation roadmap

| Phase | Deliverables | Exit criteria |
|---|---|---|
| 0. Strategy | Business problem, accountable owner, risk appetite and baseline | Measurable objective and prohibited-use list |
| 1. Discovery | Process map, data inventory, user research and legal assessment | Data access and lawful purpose confirmed |
| 2. Prototype | Baseline model or bounded assistant, test corpus and threat model | Reproducible result on representative cases |
| 3. Validation | Independent challenge, fairness, privacy, security and resilience tests | Material issues resolved or formally accepted |
| 4. Pilot | Limited cohort, shadow mode, fallback and human review | Pre-agreed quality and safety thresholds met |
| 5. Production | Monitoring, support, audit, incident and vendor controls | Operational readiness and approvals complete |
| 6. Optimisation | Drift review, cost analysis, feedback and retraining | Benefits sustained without control degradation |

## 18. Further institutional references

- [Bank of England and FCA — Artificial intelligence in UK financial services 2026](https://www.bankofengland.co.uk/report/2026/artificial-intelligence-in-uk-financial-services-2026)
- [European Banking Authority](https://www.eba.europa.eu/)
- [European Central Bank — Financial Stability Review](https://www.ecb.europa.eu/press/financial-stability-publications/fsr/html/index.en.html)
- [Financial Stability Board — AI and financial stability](https://www.fsb.org/2024/11/the-financial-stability-implications-of-artificial-intelligence/)
- [OCC Bulletin 2026-13 — Revised interagency Model Risk Management guidance](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-13.html)
- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
- [EU AI Act](https://eur-lex.europa.eu/eli/reg/2024/1689/oj/eng)
- [ISO/IEC 42001 — AI management systems](https://www.iso.org/standard/81230.html)
- [OECD AI Policy Observatory](https://oecd.ai/)
- [BIS Innovation Hub](https://www.bis.org/about/innovation-hub/overviewtopics.htm)

## 19. Glossary

- **AI system:** a machine-based system that infers outputs such as predictions, content, recommendations or decisions.
- **Foundation model:** a broadly trained model adaptable to multiple downstream tasks.
- **LLM:** a large language model trained to process and generate language.
- **RAG:** retrieval-augmented generation; combines retrieval from a knowledge source with model-generated responses.
- **Embedding:** a numerical representation used to compare semantic similarity.
- **Fine-tuning:** further training a model on task- or domain-specific examples.
- **Agent:** an AI system that can pursue a goal through iterative reasoning and tool use with some degree of autonomy.
- **MLOps / LLMOps:** engineering practices for deploying, monitoring and governing ML and LLM applications.
- **Drift:** change in input data, relationships or outcome patterns that can degrade model performance.
- **Explainability:** methods for making model behaviour or outputs more understandable; explanation is not proof of correctness or causality.
- **Human-in-the-loop:** a design in which people review, approve, correct or override system outputs.

## 20. Editorial and operational cautions

1. Confirm links, versions, access conditions and licences before use. Some courses, books and datasets change access terms.
2. Do not infer production readiness from a GitHub star count, benchmark score, vendor demonstration or public case study.
3. Do not train on customer data without approved purpose, legal basis, privacy controls and contractual permission.
4. Never let an LLM invent balances, rates, legal obligations, customer entitlements or transaction status.
5. Keep deterministic policy and authorisation outside the model.
6. Treat credit, AML, fraud and customer-impacting applications as high-control use cases.
7. Review this guide as standards, supervisory guidance, APIs and model capabilities evolve.
