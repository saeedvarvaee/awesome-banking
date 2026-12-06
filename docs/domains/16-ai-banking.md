<!-- GOOGLE_TRANSLATE:START -->
> **Read this page in:** [English](https://translate.google.com/translate?sl=en&tl=en&u=https%3A%2F%2Fgithub.com%2Fsaeedvarvaee%2Fawesome-banking%2Fblob%2Fmain%2Fdocs%2Fdomains%2F16-ai-banking.md) · [فارسی](https://translate.google.com/translate?sl=en&tl=fa&u=https%3A%2F%2Fgithub.com%2Fsaeedvarvaee%2Fawesome-banking%2Fblob%2Fmain%2Fdocs%2Fdomains%2F16-ai-banking.md) · [العربية](https://translate.google.com/translate?sl=en&tl=ar&u=https%3A%2F%2Fgithub.com%2Fsaeedvarvaee%2Fawesome-banking%2Fblob%2Fmain%2Fdocs%2Fdomains%2F16-ai-banking.md) · [简体中文](https://translate.google.com/translate?sl=en&tl=zh-CN&u=https%3A%2F%2Fgithub.com%2Fsaeedvarvaee%2Fawesome-banking%2Fblob%2Fmain%2Fdocs%2Fdomains%2F16-ai-banking.md) · [Español](https://translate.google.com/translate?sl=en&tl=es&u=https%3A%2F%2Fgithub.com%2Fsaeedvarvaee%2Fawesome-banking%2Fblob%2Fmain%2Fdocs%2Fdomains%2F16-ai-banking.md) · [हिन्दी](https://translate.google.com/translate?sl=en&tl=hi&u=https%3A%2F%2Fgithub.com%2Fsaeedvarvaee%2Fawesome-banking%2Fblob%2Fmain%2Fdocs%2Fdomains%2F16-ai-banking.md) · [Français](https://translate.google.com/translate?sl=en&tl=fr&u=https%3A%2F%2Fgithub.com%2Fsaeedvarvaee%2Fawesome-banking%2Fblob%2Fmain%2Fdocs%2Fdomains%2F16-ai-banking.md)
>
> *Machine translation by Google Translate. The English source remains authoritative. Verify technical, legal and regulatory terminology against the original.*
<!-- GOOGLE_TRANSLATE:END -->

[← Previous: Core Banking Systems](https://github.com/saeedvarvaee/awesome-banking/blob/main/docs/domains/15-core-banking.md) · [Next: Banking Data and Analytics →](https://github.com/saeedvarvaee/awesome-banking/blob/main/docs/domains/17-banking-data-analytics.md)

## 16. Artificial Intelligence in Banking

**Full field guide:** [Artificial Intelligence in Banking — architecture, models, banking chatbots, RAG, agentic AI, implementation blueprints, evaluation, governance, datasets, repositories, books and courses](https://github.com/saeedvarvaee/awesome-banking/blob/main/docs/ARTIFICIAL_INTELLIGENCE_IN_BANKING.md). The [AI Banking knowledge page](https://saeedvarvaee.github.io/awesome-banking/en/knowledge/ai-banking/) brings together the curated resources and topic map.

### Banking AI: scope and system design

AI in banking spans more than chatbots. The domain includes credit risk and underwriting, fraud and AML, customer analytics, document intelligence, forecasting, treasury, cybersecurity, regulatory intelligence, employee copilots and customer-facing assistants. It includes classical statistical models, gradient boosting, graph learning, NLP, deep learning, foundation models and bounded AI agents.

A bank-grade reference architecture connects authenticated channels to API and policy gateways, workflow orchestration, deterministic decision services, ML inference, an LLM/agent gateway, approved retrieval and tools, governed data platforms, model registries, evaluation, monitoring and immutable audit. The model must not become the authority for customer identity, account entitlements, policy interpretation or transaction execution.

### Core engineering and learning tracks

- **Predictive banking models:** logistic regression, scorecards, random forests, XGBoost, LightGBM, calibration, PD/LGD/EAD, fraud detection, anomaly detection and graph analytics.
- **Generative AI:** foundation models, prompt design, structured outputs, embeddings, retrieval-augmented generation (RAG), fine-tuning, LoRA, model routing and evaluation.
- **Banking assistants:** authenticated customer chatbots, employee knowledge copilots, policy search, document intelligence, voice analytics and human escalation.
- **Agentic workflows:** tool calling, stateful orchestration, least-privilege access, approval gates, idempotency, audit trails, sandboxing and kill switches.
- **MLOps / LLMOps:** data and feature pipelines, experiment tracking, model registry, CI/CD, canary release, drift monitoring, prompt and retrieval versioning, observability and rollback.
- **Responsible AI:** model inventory, independent validation, explainability, fairness, privacy, cybersecurity, third-party risk, operational resilience and change control.

### Selected authoritative references

- [Bank of England and FCA — Artificial intelligence in UK financial services 2026](https://www.bankofengland.co.uk/report/2026/artificial-intelligence-in-uk-financial-services-2026) — current survey of adoption, generative AI, use cases, materiality and risk.
- [Financial Stability Board — The Financial Stability Implications of Artificial Intelligence](https://www.fsb.org/2024/11/the-financial-stability-implications-of-artificial-intelligence/) — financial stability, concentration, cyber and model risk.
- [OCC Bulletin 2026-13 — Revised Model Risk Management Guidance](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-13.html) — current US interagency model-risk guidance; it supersedes prior guidance identified in the bulletin and excludes generative and agentic AI models from its scope.
- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework) and [Generative AI Profile](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf).
- [EU AI Act](https://eur-lex.europa.eu/eli/reg/2024/1689/oj/eng) and [ISO/IEC 42001](https://www.iso.org/standard/81230.html).

### Models, datasets and developer projects

- **Finance language models:** [FinBERT](https://github.com/ProsusAI/finBERT), [FinGPT](https://github.com/AI4Finance-Foundation/FinGPT), [FinRobot](https://github.com/AI4Finance-Foundation/FinRobot).
- **Finance ML companion code:** [ML Finance Codes](https://github.com/mfrdixon/ML_Finance_Codes), the authors' companion notebooks for *Machine Learning in Finance*.
- **Financial QA and benchmarks:** [FinanceBench](https://github.com/patronus-ai/financebench), [FinQA](https://github.com/czyssrs/FinQA), TAT-QA and ConvFinQA.
- **AML research:** [IBM AMLSim](https://github.com/IBM/AMLSim) for synthetic transaction networks; synthetic results must not be treated as production evidence.
- **Fairness, explanation and monitoring:** [Fairlearn](https://github.com/fairlearn/fairlearn), [AI Fairness 360](https://github.com/Trusted-AI/AIF360), [SHAP](https://github.com/shap/shap), [Evidently](https://github.com/evidentlyai/evidently).
- **RAG and LLM operations:** [Langfuse](https://github.com/langfuse/langfuse), [Ragas](https://github.com/explodinggradients/ragas), [Presidio](https://github.com/microsoft/presidio), [LangGraph](https://github.com/langchain-ai/langgraph).

### Courses, books and practical learning

Free learning starts include [Google Machine Learning Crash Course](https://developers.google.com/machine-learning/crash-course), [Kaggle Learn](https://www.kaggle.com/learn), [fast.ai](https://course.fast.ai/), [Hugging Face Course](https://huggingface.co/learn), [Microsoft Generative AI for Beginners](https://github.com/microsoft/generative-ai-for-beginners), [Full Stack Deep Learning](https://fullstackdeeplearning.com/) and [scikit-learn MOOC](https://inria.github.io/scikit-learn-mooc/). Recommended books include *An Introduction to Statistical Learning*, *Machine Learning in Finance*, *Designing Machine Learning Systems* and *AI Engineering: Building Applications with Foundation Models*. The field guide provides a structured reading sequence and practical project blueprints.

### Public banking examples

Study [Bank of America Erica](https://promotions.bankofamerica.com/digitalbanking/mobilebanking/erica), JPMorganChase COiN, Morgan Stanley's advisor knowledge assistant, DBS's AI-led digital banking work, NatWest Cora, Capital One Eno and Mastercard Decision Intelligence. Erica is an important counterexample: Bank of America's service agreement describes its language understanding as AI/NLP with predefined responses and says it does not use generative AI or LLMs. These public examples illustrate different patterns; they are not independently verified performance benchmarks or proof that a design can be copied without controls.


### AI Applications

- AI in Banking
- Machine Learning
- Deep Learning
- Generative AI
- Large Language Models
- Agentic AI
- Intelligent Automation
- Credit Scoring
- Fraud Detection
- AML Monitoring
- Customer Segmentation
- Predictive Analytics
- Personalized Banking
- Customer Service Automation
- AI-Powered Underwriting
- Document Intelligence
- Regulatory Intelligence
- Risk Forecasting
- Algorithmic Decision-Making
- AI Governance
- Explainable AI
- Model Risk Management

### AI Frameworks and Tools

- [Python](https://www.python.org/)
- [PyTorch](https://pytorch.org/)
- [TensorFlow](https://www.tensorflow.org/)
- [Scikit-learn](https://scikit-learn.org/)
- [Hugging Face](https://huggingface.co/)
- [LangChain](https://www.langchain.com/)
- [LlamaIndex](https://www.llamaindex.ai/)
- [MLflow](https://mlflow.org/)
- [Weights & Biases](https://wandb.ai/)
- [Jupyter](https://jupyter.org/)
- [Apache Spark](https://spark.apache.org/)
- [NVIDIA](https://www.nvidia.com/)

### AI Governance and Research

- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
- [OECD AI](https://oecd.ai/)
- [European Commission AI Act](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai)
- [BIS](https://www.bis.org/)
- [Financial Stability Board](https://www.fsb.org/)

<!-- OPEN_SOURCE_PROJECTS:START -->

### Open-source projects and practical tools

<a id="project-001"></a>
<details>
<summary><strong>#001 · TradingAgents</strong> — A multi-agent framework that separates financial research into analyst roles such as fundamentals, sentiment, technical analysis and risk.</summary>

<p><a href="https://github.com/TauricResearch/TradingAgents"><img height="336" src="https://opengraph.githubassets.com/1/TauricResearch/TradingAgents" alt="GitHub repository preview for TradingAgents" width="640" /></a></p>

<p><img height="24" width="120" src="https://img.shields.io/github/stars/TauricResearch/TradingAgents?style=flat-square&label=stars" alt="GitHub stars" /> <img height="24" width="120" src="https://img.shields.io/github/last-commit/TauricResearch/TradingAgents?style=flat-square&label=last%20commit" alt="Last commit" /> <img height="24" width="120" src="https://img.shields.io/github/license/TauricResearch/TradingAgents?style=flat-square" alt="Repository license" /></p>

**Repository:** [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents)

**Practical banking use:** Use it to model an investment committee workflow and compare how specialist agents justify a portfolio decision.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-002"></a>
<details>
<summary><strong>#002 · AI Hedge Fund</strong> — An educational multi-agent investment research and portfolio simulation project.</summary>

<p><a href="https://github.com/virattt/ai-hedge-fund"><img height="336" src="https://opengraph.githubassets.com/1/virattt/ai-hedge-fund" alt="GitHub repository preview for AI Hedge Fund" width="640" /></a></p>

<p><img height="24" width="120" src="https://img.shields.io/github/stars/virattt/ai-hedge-fund?style=flat-square&label=stars" alt="GitHub stars" /> <img height="24" width="120" src="https://img.shields.io/github/last-commit/virattt/ai-hedge-fund?style=flat-square&label=last%20commit" alt="Last commit" /> <img height="24" width="120" src="https://img.shields.io/github/license/virattt/ai-hedge-fund?style=flat-square" alt="Repository license" /></p>

**Repository:** [virattt/ai-hedge-fund](https://github.com/virattt/ai-hedge-fund)

**Practical banking use:** Use it to study analyst roles, investment theses and portfolio-level decision support. It is not a licensed hedge fund or a validated trading system.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-003"></a>
<details>
<summary><strong>#003 · Vibe-Trading</strong> — A natural-language-oriented trading agent that helps translate investment ideas into strategy workflows.</summary>

<p><a href="https://github.com/HKUDS/Vibe-Trading"><img height="336" src="https://opengraph.githubassets.com/1/HKUDS/Vibe-Trading" alt="GitHub repository preview for Vibe-Trading" width="640" /></a></p>

<p><img height="24" width="120" src="https://img.shields.io/github/stars/HKUDS/Vibe-Trading?style=flat-square&label=stars" alt="GitHub stars" /> <img height="24" width="120" src="https://img.shields.io/github/last-commit/HKUDS/Vibe-Trading?style=flat-square&label=last%20commit" alt="Last commit" /> <img height="24" width="120" src="https://img.shields.io/github/license/HKUDS/Vibe-Trading?style=flat-square" alt="Repository license" /></p>

**Repository:** [HKUDS/Vibe-Trading](https://github.com/HKUDS/Vibe-Trading)

**Practical banking use:** Use it to prototype an analyst interface that turns a research question into a testable trading hypothesis.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-004"></a>
<details>
<summary><strong>#004 · Dexter</strong> — An autonomous agent for deep financial research and multi-step company analysis.</summary>

<p><a href="https://github.com/virattt/dexter"><img height="336" src="https://opengraph.githubassets.com/1/virattt/dexter" alt="GitHub repository preview for Dexter" width="640" /></a></p>

<p><img height="24" width="120" src="https://img.shields.io/github/stars/virattt/dexter?style=flat-square&label=stars" alt="GitHub stars" /> <img height="24" width="120" src="https://img.shields.io/github/last-commit/virattt/dexter?style=flat-square&label=last%20commit" alt="Last commit" /> <img height="24" width="120" src="https://img.shields.io/github/license/virattt/dexter?style=flat-square" alt="Repository license" /></p>

**Repository:** [virattt/dexter](https://github.com/virattt/dexter)

**Practical banking use:** Use it to assemble a first-pass company research brief before a corporate credit or investment review.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-005"></a>
<details>
<summary><strong>#005 · FinRobot</strong> — An AI-agent platform for financial analysis, equity research, valuation and investment workflows.</summary>

<p><a href="https://github.com/AI4Finance-Foundation/FinRobot"><img height="336" src="https://opengraph.githubassets.com/1/AI4Finance-Foundation/FinRobot" alt="GitHub repository preview for FinRobot" width="640" /></a></p>

<p><img height="24" width="120" src="https://img.shields.io/github/stars/AI4Finance-Foundation/FinRobot?style=flat-square&label=stars" alt="GitHub stars" /> <img height="24" width="120" src="https://img.shields.io/github/last-commit/AI4Finance-Foundation/FinRobot?style=flat-square&label=last%20commit" alt="Last commit" /> <img height="24" width="120" src="https://img.shields.io/github/license/AI4Finance-Foundation/FinRobot?style=flat-square" alt="Repository license" /></p>

**Repository:** [AI4Finance-Foundation/FinRobot](https://github.com/AI4Finance-Foundation/FinRobot)

**Practical banking use:** Use it to prototype an analyst assistant that drafts a company profile, valuation inputs and investment memo for human review.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-006"></a>
<details>
<summary><strong>#006 · Fincept Terminal</strong> — A desktop-oriented financial terminal combining market data, macroeconomic research and analytical tools.</summary>

<p><a href="https://github.com/Fincept-Corporation/FinceptTerminal"><img height="336" src="https://opengraph.githubassets.com/1/Fincept-Corporation/FinceptTerminal" alt="GitHub repository preview for Fincept Terminal" width="640" /></a></p>

<p><img height="24" width="120" src="https://img.shields.io/github/stars/Fincept-Corporation/FinceptTerminal?style=flat-square&label=stars" alt="GitHub stars" /> <img height="24" width="120" src="https://img.shields.io/github/last-commit/Fincept-Corporation/FinceptTerminal?style=flat-square&label=last%20commit" alt="Last commit" /> <img height="24" width="120" src="https://img.shields.io/github/license/Fincept-Corporation/FinceptTerminal?style=flat-square" alt="Repository license" /></p>

**Repository:** [Fincept-Corporation/FinceptTerminal](https://github.com/Fincept-Corporation/FinceptTerminal)

**Practical banking use:** Use it as a learning environment for market monitoring and macro-financial research. Check AGPL and edition boundaries before redistribution.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-008"></a>
<details>
<summary><strong>#008 · FinGPT</strong> — Open financial language-model research covering financial sentiment, news and domain adaptation.</summary>

<p><a href="https://github.com/AI4Finance-Foundation/FinGPT"><img height="336" src="https://opengraph.githubassets.com/1/AI4Finance-Foundation/FinGPT" alt="GitHub repository preview for FinGPT" width="640" /></a></p>

<p><img height="24" width="120" src="https://img.shields.io/github/stars/AI4Finance-Foundation/FinGPT?style=flat-square&label=stars" alt="GitHub stars" /> <img height="24" width="120" src="https://img.shields.io/github/last-commit/AI4Finance-Foundation/FinGPT?style=flat-square&label=last%20commit" alt="Last commit" /> <img height="24" width="120" src="https://img.shields.io/github/license/AI4Finance-Foundation/FinGPT?style=flat-square" alt="Repository license" /></p>

**Repository:** [AI4Finance-Foundation/FinGPT](https://github.com/AI4Finance-Foundation/FinGPT)

**Practical banking use:** Use it to test sentiment extraction from earnings releases, central-bank statements and financial news.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-009"></a>
<details>
<summary><strong>#009 · FinRL</strong> — A research framework for financial reinforcement learning and portfolio or trading experiments.</summary>

<p><a href="https://github.com/AI4Finance-Foundation/FinRL"><img height="336" src="https://opengraph.githubassets.com/1/AI4Finance-Foundation/FinRL" alt="GitHub repository preview for FinRL" width="640" /></a></p>

<p><img height="24" width="120" src="https://img.shields.io/github/stars/AI4Finance-Foundation/FinRL?style=flat-square&label=stars" alt="GitHub stars" /> <img height="24" width="120" src="https://img.shields.io/github/last-commit/AI4Finance-Foundation/FinRL?style=flat-square&label=last%20commit" alt="Last commit" /> <img height="24" width="120" src="https://img.shields.io/github/license/AI4Finance-Foundation/FinRL?style=flat-square" alt="Repository license" /></p>

**Repository:** [AI4Finance-Foundation/FinRL](https://github.com/AI4Finance-Foundation/FinRL)

**Practical banking use:** Use it to compare reinforcement-learning policies in controlled historical-market experiments, with careful out-of-sample testing.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-010"></a>
<details>
<summary><strong>#010 · FinRL-Trading / FinRL-X</strong> — A modular AI-native quantitative-trading stack connecting data, strategy composition, backtesting and broker execution.</summary>

<p><a href="https://github.com/AI4Finance-Foundation/FinRL-Trading"><img height="336" src="https://opengraph.githubassets.com/1/AI4Finance-Foundation/FinRL-Trading" alt="GitHub repository preview for FinRL-Trading / FinRL-X" width="640" /></a></p>

<p><img height="24" width="120" src="https://img.shields.io/github/stars/AI4Finance-Foundation/FinRL-Trading?style=flat-square&label=stars" alt="GitHub stars" /> <img height="24" width="120" src="https://img.shields.io/github/last-commit/AI4Finance-Foundation/FinRL-Trading?style=flat-square&label=last%20commit" alt="Last commit" /> <img height="24" width="120" src="https://img.shields.io/github/license/AI4Finance-Foundation/FinRL-Trading?style=flat-square" alt="Repository license" /></p>

**Repository:** [AI4Finance-Foundation/FinRL-Trading](https://github.com/AI4Finance-Foundation/FinRL-Trading)

**Practical banking use:** Use it to study a deployment-consistent research pipeline from portfolio weights to paper-trading execution.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-011"></a>
<details>
<summary><strong>#011 · FinRL-Meta</strong> — Dynamic datasets and market environments for training and evaluating financial reinforcement-learning agents.</summary>

<p><a href="https://github.com/AI4Finance-Foundation/FinRL-Meta"><img height="336" src="https://opengraph.githubassets.com/1/AI4Finance-Foundation/FinRL-Meta" alt="GitHub repository preview for FinRL-Meta" width="640" /></a></p>

<p><img height="24" width="120" src="https://img.shields.io/github/stars/AI4Finance-Foundation/FinRL-Meta?style=flat-square&label=stars" alt="GitHub stars" /> <img height="24" width="120" src="https://img.shields.io/github/last-commit/AI4Finance-Foundation/FinRL-Meta?style=flat-square&label=last%20commit" alt="Last commit" /> <img height="24" width="120" src="https://img.shields.io/github/license/AI4Finance-Foundation/FinRL-Meta?style=flat-square" alt="Repository license" /></p>

**Repository:** [AI4Finance-Foundation/FinRL-Meta](https://github.com/AI4Finance-Foundation/FinRL-Meta)

**Practical banking use:** Use it to test how market regimes and environment design affect the robustness of trading agents.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-012"></a>
<details>
<summary><strong>#012 · FinNLP</strong> — Tools and datasets for collecting and processing internet-scale financial text and market-related information.</summary>

<p><a href="https://github.com/AI4Finance-Foundation/FinNLP"><img height="336" src="https://opengraph.githubassets.com/1/AI4Finance-Foundation/FinNLP" alt="GitHub repository preview for FinNLP" width="640" /></a></p>

<p><img height="24" width="120" src="https://img.shields.io/github/stars/AI4Finance-Foundation/FinNLP?style=flat-square&label=stars" alt="GitHub stars" /> <img height="24" width="120" src="https://img.shields.io/github/last-commit/AI4Finance-Foundation/FinNLP?style=flat-square&label=last%20commit" alt="Last commit" /> <img height="24" width="120" src="https://img.shields.io/github/license/AI4Finance-Foundation/FinNLP?style=flat-square" alt="Repository license" /></p>

**Repository:** [AI4Finance-Foundation/FinNLP](https://github.com/AI4Finance-Foundation/FinNLP)

**Practical banking use:** Use it to build reproducible datasets for news analytics, investor sentiment and financial text research.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-013"></a>
<details>
<summary><strong>#013 · FinBERT</strong> — A BERT-based language model adapted to financial text and sentiment classification.</summary>

<p><a href="https://github.com/ProsusAI/finBERT"><img height="336" src="https://opengraph.githubassets.com/1/ProsusAI/finBERT" alt="GitHub repository preview for FinBERT" width="640" /></a></p>

<p><img height="24" width="120" src="https://img.shields.io/github/stars/ProsusAI/finBERT?style=flat-square&label=stars" alt="GitHub stars" /> <img height="24" width="120" src="https://img.shields.io/github/last-commit/ProsusAI/finBERT?style=flat-square&label=last%20commit" alt="Last commit" /> <img height="24" width="120" src="https://img.shields.io/github/license/ProsusAI/finBERT?style=flat-square" alt="Repository license" /></p>

**Repository:** [ProsusAI/finBERT](https://github.com/ProsusAI/finBERT)

**Practical banking use:** Use it to classify earnings-call statements and financial headlines as positive, negative or neutral, then validate against human labels.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-014"></a>
<details>
<summary><strong>#014 · ElegantRL</strong> — A lightweight deep reinforcement-learning library with algorithms that can be applied to financial decision problems.</summary>

<p><a href="https://github.com/AI4Finance-Foundation/ElegantRL"><img height="336" src="https://opengraph.githubassets.com/1/AI4Finance-Foundation/ElegantRL" alt="GitHub repository preview for ElegantRL" width="640" /></a></p>

<p><img height="24" width="120" src="https://img.shields.io/github/stars/AI4Finance-Foundation/ElegantRL?style=flat-square&label=stars" alt="GitHub stars" /> <img height="24" width="120" src="https://img.shields.io/github/last-commit/AI4Finance-Foundation/ElegantRL?style=flat-square&label=last%20commit" alt="Last commit" /> <img height="24" width="120" src="https://img.shields.io/github/license/AI4Finance-Foundation/ElegantRL?style=flat-square" alt="Repository license" /></p>

**Repository:** [AI4Finance-Foundation/ElegantRL](https://github.com/AI4Finance-Foundation/ElegantRL)

**Practical banking use:** Use it to understand and benchmark RL algorithms before applying them to portfolio allocation or execution research.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-015"></a>
<details>
<summary><strong>#015 · Agentic Trading Lab</strong> — A research environment for designing and evaluating LLM-based trading agents.</summary>

<p><a href="https://github.com/Open-Finance-Lab/AgenticTrading"><img height="336" src="https://opengraph.githubassets.com/1/Open-Finance-Lab/AgenticTrading" alt="GitHub repository preview for Agentic Trading Lab" width="640" /></a></p>

<p><img height="24" width="120" src="https://img.shields.io/github/stars/Open-Finance-Lab/AgenticTrading?style=flat-square&label=stars" alt="GitHub stars" /> <img height="24" width="120" src="https://img.shields.io/github/last-commit/Open-Finance-Lab/AgenticTrading?style=flat-square&label=last%20commit" alt="Last commit" /> <img height="24" width="120" src="https://img.shields.io/github/license/Open-Finance-Lab/AgenticTrading?style=flat-square" alt="Repository license" /></p>

**Repository:** [Open-Finance-Lab/AgenticTrading](https://github.com/Open-Finance-Lab/AgenticTrading)

**Practical banking use:** Use it to compare agent behaviour under different market scenarios and evaluate whether apparent backtest gains survive realistic constraints.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-018"></a>
<details>
<summary><strong>#018 · PyOD</strong> — A Python toolkit for detecting outliers and anomalous observations across many algorithms.</summary>

<p><a href="https://github.com/yzhao062/pyod"><img height="336" src="https://opengraph.githubassets.com/1/yzhao062/pyod" alt="GitHub repository preview for PyOD" width="640" /></a></p>

<p><img height="24" width="120" src="https://img.shields.io/github/stars/yzhao062/pyod?style=flat-square&label=stars" alt="GitHub stars" /> <img height="24" width="120" src="https://img.shields.io/github/last-commit/yzhao062/pyod?style=flat-square&label=last%20commit" alt="Last commit" /> <img height="24" width="120" src="https://img.shields.io/github/license/yzhao062/pyod?style=flat-square" alt="Repository license" /></p>

**Repository:** [yzhao062/pyod](https://github.com/yzhao062/pyod)

**Practical banking use:** Use it to flag unusual transaction patterns or abnormal account behaviour for investigation, not as an autonomous fraud verdict.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-019"></a>
<details>
<summary><strong>#019 · XGBoost</strong> — A high-performance gradient-boosting library for classification and prediction.</summary>

<p><a href="https://github.com/dmlc/xgboost"><img height="336" src="https://opengraph.githubassets.com/1/dmlc/xgboost" alt="GitHub repository preview for XGBoost" width="640" /></a></p>

<p><img height="24" width="120" src="https://img.shields.io/github/stars/dmlc/xgboost?style=flat-square&label=stars" alt="GitHub stars" /> <img height="24" width="120" src="https://img.shields.io/github/last-commit/dmlc/xgboost?style=flat-square&label=last%20commit" alt="Last commit" /> <img height="24" width="120" src="https://img.shields.io/github/license/dmlc/xgboost?style=flat-square" alt="Repository license" /></p>

**Repository:** [dmlc/xgboost](https://github.com/dmlc/xgboost)

**Practical banking use:** Use it to build a baseline probability-of-default model from a properly governed, de-identified credit dataset.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-020"></a>
<details>
<summary><strong>#020 · LightGBM</strong> — A gradient-boosting framework designed for efficient learning on large structured datasets.</summary>

<p><a href="https://github.com/microsoft/LightGBM"><img height="336" src="https://opengraph.githubassets.com/1/microsoft/LightGBM" alt="GitHub repository preview for LightGBM" width="640" /></a></p>

<p><img height="24" width="120" src="https://img.shields.io/github/stars/microsoft/LightGBM?style=flat-square&label=stars" alt="GitHub stars" /> <img height="24" width="120" src="https://img.shields.io/github/last-commit/microsoft/LightGBM?style=flat-square&label=last%20commit" alt="Last commit" /> <img height="24" width="120" src="https://img.shields.io/github/license/microsoft/LightGBM?style=flat-square" alt="Repository license" /></p>

**Repository:** [microsoft/LightGBM](https://github.com/microsoft/LightGBM)

**Practical banking use:** Use it to compare credit-risk and fraud models against simpler baselines while monitoring bias and model drift.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-021"></a>
<details>
<summary><strong>#021 · SHAP</strong> — A model-explanation toolkit that attributes predictions to input features.</summary>

<p><a href="https://github.com/shap/shap"><img height="336" src="https://opengraph.githubassets.com/1/shap/shap" alt="GitHub repository preview for SHAP" width="640" /></a></p>

<p><img height="24" width="120" src="https://img.shields.io/github/stars/shap/shap?style=flat-square&label=stars" alt="GitHub stars" /> <img height="24" width="120" src="https://img.shields.io/github/last-commit/shap/shap?style=flat-square&label=last%20commit" alt="Last commit" /> <img height="24" width="120" src="https://img.shields.io/github/license/shap/shap?style=flat-square" alt="Repository license" /></p>

**Repository:** [shap/shap](https://github.com/shap/shap)

**Practical banking use:** Use it to explain which variables drive a credit-risk model score and support model-risk review. Explanations do not establish causal relationships.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-022"></a>
<details>
<summary><strong>#022 · River</strong> — A library for online machine learning on continuously arriving data streams.</summary>

<p><a href="https://github.com/online-ml/river"><img height="336" src="https://opengraph.githubassets.com/1/online-ml/river" alt="GitHub repository preview for River" width="640" /></a></p>

<p><img height="24" width="120" src="https://img.shields.io/github/stars/online-ml/river?style=flat-square&label=stars" alt="GitHub stars" /> <img height="24" width="120" src="https://img.shields.io/github/last-commit/online-ml/river?style=flat-square&label=last%20commit" alt="Last commit" /> <img height="24" width="120" src="https://img.shields.io/github/license/online-ml/river?style=flat-square" alt="Repository license" /></p>

**Repository:** [online-ml/river](https://github.com/online-ml/river)

**Practical banking use:** Use it to study incremental fraud detection and concept drift as customer transaction patterns evolve.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-023"></a>
<details>
<summary><strong>#023 · Cleanlab</strong> — Tools for identifying label errors and quality problems in machine-learning datasets.</summary>

<p><a href="https://github.com/cleanlab/cleanlab"><img height="336" src="https://opengraph.githubassets.com/1/cleanlab/cleanlab" alt="GitHub repository preview for Cleanlab" width="640" /></a></p>

<p><img height="24" width="120" src="https://img.shields.io/github/stars/cleanlab/cleanlab?style=flat-square&label=stars" alt="GitHub stars" /> <img height="24" width="120" src="https://img.shields.io/github/last-commit/cleanlab/cleanlab?style=flat-square&label=last%20commit" alt="Last commit" /> <img height="24" width="120" src="https://img.shields.io/github/license/cleanlab/cleanlab?style=flat-square" alt="Repository license" /></p>

**Repository:** [cleanlab/cleanlab](https://github.com/cleanlab/cleanlab)

**Practical banking use:** Use it to audit historical loan-performance labels before training a default prediction model.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-024"></a>
<details>
<summary><strong>#024 · MLflow</strong> — An open platform for tracking experiments, packaging models and managing machine-learning lifecycles.</summary>

<p><a href="https://github.com/mlflow/mlflow"><img height="336" src="https://opengraph.githubassets.com/1/mlflow/mlflow" alt="GitHub repository preview for MLflow" width="640" /></a></p>

<p><img height="24" width="120" src="https://img.shields.io/github/stars/mlflow/mlflow?style=flat-square&label=stars" alt="GitHub stars" /> <img height="24" width="120" src="https://img.shields.io/github/last-commit/mlflow/mlflow?style=flat-square&label=last%20commit" alt="Last commit" /> <img height="24" width="120" src="https://img.shields.io/github/license/mlflow/mlflow?style=flat-square" alt="Repository license" /></p>

**Repository:** [mlflow/mlflow](https://github.com/mlflow/mlflow)

**Practical banking use:** Use it to record model versions, training data references and validation results for a bank credit-scoring prototype.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-025"></a>
<details>
<summary><strong>#025 · Langfuse</strong> — Observability and evaluation infrastructure for LLM applications and AI agents.</summary>

<p><a href="https://github.com/langfuse/langfuse"><img height="336" src="https://opengraph.githubassets.com/1/langfuse/langfuse" alt="GitHub repository preview for Langfuse" width="640" /></a></p>

<p><img height="24" width="120" src="https://img.shields.io/github/stars/langfuse/langfuse?style=flat-square&label=stars" alt="GitHub stars" /> <img height="24" width="120" src="https://img.shields.io/github/last-commit/langfuse/langfuse?style=flat-square&label=last%20commit" alt="Last commit" /> <img height="24" width="120" src="https://img.shields.io/github/license/langfuse/langfuse?style=flat-square" alt="Repository license" /></p>

**Repository:** [langfuse/langfuse](https://github.com/langfuse/langfuse)

**Practical banking use:** Use it to trace a banking assistant's prompts, tool calls, latency and evaluation scores during controlled testing.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-094"></a>
<details>
<summary><strong>#094 · Awesome AI4Finance</strong> — A curated index of AI-for-finance repositories, research and learning resources.</summary>

<p><a href="https://github.com/AI4Finance-Foundation/Awesome_AI4Finance"><img height="336" src="https://opengraph.githubassets.com/1/AI4Finance-Foundation/Awesome_AI4Finance" alt="GitHub repository preview for Awesome AI4Finance" width="640" /></a></p>

<p><img height="24" width="120" src="https://img.shields.io/github/stars/AI4Finance-Foundation/Awesome_AI4Finance?style=flat-square&label=stars" alt="GitHub stars" /> <img height="24" width="120" src="https://img.shields.io/github/last-commit/AI4Finance-Foundation/Awesome_AI4Finance?style=flat-square&label=last%20commit" alt="Last commit" /> <img height="24" width="120" src="https://img.shields.io/github/license/AI4Finance-Foundation/Awesome_AI4Finance?style=flat-square" alt="Repository license" /></p>

**Repository:** [AI4Finance-Foundation/Awesome_AI4Finance](https://github.com/AI4Finance-Foundation/Awesome_AI4Finance)

**Practical banking use:** Use it to discover related projects in financial NLP, reinforcement learning, quantitative research and portfolio optimisation.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-096"></a>
<details>
<summary><strong>#096 · Awesome Trading Agents</strong> — A collection of LLM-based trading agents, MCP integrations and related research tools.</summary>

<p><a href="https://github.com/LLMQuant/awesome-trading-agents"><img height="336" src="https://opengraph.githubassets.com/1/LLMQuant/awesome-trading-agents" alt="GitHub repository preview for Awesome Trading Agents" width="640" /></a></p>

<p><img height="24" width="120" src="https://img.shields.io/github/stars/LLMQuant/awesome-trading-agents?style=flat-square&label=stars" alt="GitHub stars" /> <img height="24" width="120" src="https://img.shields.io/github/last-commit/LLMQuant/awesome-trading-agents?style=flat-square&label=last%20commit" alt="Last commit" /> <img height="24" width="120" src="https://img.shields.io/github/license/LLMQuant/awesome-trading-agents?style=flat-square" alt="Repository license" /></p>

**Repository:** [LLMQuant/awesome-trading-agents](https://github.com/LLMQuant/awesome-trading-agents)

**Practical banking use:** Use it to survey agent architectures and identify projects for controlled evaluation rather than assuming trading performance.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-097"></a>
<details>
<summary><strong>#097 · Awesome Finance Agents</strong> — A directory of AI agents for financial research, operations, risk, compliance and accounting.</summary>

<p><a href="https://github.com/aowang-ai/awesome-finance-agents"><img height="336" src="https://opengraph.githubassets.com/1/aowang-ai/awesome-finance-agents" alt="GitHub repository preview for Awesome Finance Agents" width="640" /></a></p>

<p><img height="24" width="120" src="https://img.shields.io/github/stars/aowang-ai/awesome-finance-agents?style=flat-square&label=stars" alt="GitHub stars" /> <img height="24" width="120" src="https://img.shields.io/github/last-commit/aowang-ai/awesome-finance-agents?style=flat-square&label=last%20commit" alt="Last commit" /> <img height="24" width="120" src="https://img.shields.io/github/license/aowang-ai/awesome-finance-agents?style=flat-square" alt="Repository license" /></p>

**Repository:** [aowang-ai/awesome-finance-agents](https://github.com/aowang-ai/awesome-finance-agents)

**Practical banking use:** Use it to discover agent patterns for internal bank workflows and compare their maturity and evidence.

**Maintenance status:** Listing only; maintenance status not audited

</details>

<a id="project-098"></a>
<details>
<summary><strong>#098 · Awesome LLM Finance</strong> — A curated collection of research, models and tools applying large language models to financial services.</summary>

<p><a href="https://github.com/simonpierreboucher02/awesome-llm-finance"><img height="336" src="https://opengraph.githubassets.com/1/simonpierreboucher02/awesome-llm-finance" alt="GitHub repository preview for Awesome LLM Finance" width="640" /></a></p>

<p><img height="24" width="120" src="https://img.shields.io/github/stars/simonpierreboucher02/awesome-llm-finance?style=flat-square&label=stars" alt="GitHub stars" /> <img height="24" width="120" src="https://img.shields.io/github/last-commit/simonpierreboucher02/awesome-llm-finance?style=flat-square&label=last%20commit" alt="Last commit" /> <img height="24" width="120" src="https://img.shields.io/github/license/simonpierreboucher02/awesome-llm-finance?style=flat-square" alt="Repository license" /></p>

**Repository:** [simonpierreboucher02/awesome-llm-finance](https://github.com/simonpierreboucher02/awesome-llm-finance)

**Practical banking use:** Use it as a literature and tooling discovery index for finance-specific language-model research.

**Maintenance status:** Listing only; maintenance status not audited

</details>

### Related project cross-references

- [#016 · OpenSanctions](#project-016)
- [#017 · Microsoft Presidio](#project-017)

<!-- OPEN_SOURCE_PROJECTS:END -->


---

---

[← Previous: Core Banking Systems](https://github.com/saeedvarvaee/awesome-banking/blob/main/docs/domains/15-core-banking.md) · [Next: Banking Data and Analytics →](https://github.com/saeedvarvaee/awesome-banking/blob/main/docs/domains/17-banking-data-analytics.md)
