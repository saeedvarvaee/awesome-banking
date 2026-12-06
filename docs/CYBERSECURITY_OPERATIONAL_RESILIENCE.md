# Cybersecurity and Operational Resilience in Banking

> A banking-first field guide to cyber defence, technology risk, fraud resilience, critical operations, business continuity, recovery engineering, regulatory obligations and the security of financial infrastructure. This is an educational reference, not a penetration-testing authorization, legal opinion or substitute for institution-specific risk assessment.

## 1. Scope and operating model

Cybersecurity protects information, systems, identities, networks and transactions against compromise. Operational resilience is the ability to continue delivering critical operations through disruption, adapt, recover and learn. A bank needs both. A secure system can still fail through a cloud outage, corrupted deployment, utility failure, supplier collapse, human error or liquidity and settlement dependencies.

Use four connected but distinct disciplines:

- **Information security:** confidentiality, integrity, availability, authenticity, accountability and privacy.
- **Cybersecurity:** prevention, detection, response and recovery from malicious digital activity.
- **Technology and ICT risk:** failures, change, architecture, data, legacy platforms, suppliers, cloud, software and infrastructure.
- **Operational resilience:** delivery of critical services within defined disruption tolerances despite severe but plausible events.

The unit of resilience analysis is not merely an application or data centre. It is the customer-facing or market-facing **important business service / critical operation**, its end-to-end process, people, data, facilities, technology, third parties and financial-market dependencies.

## 2. Banking threat landscape

Threat models should be built from the institution's business model, threat intelligence, geography, payment rails, customer base, technology stack and systemic role. Common threat families include:

- Ransomware, extortion, destructive malware and data theft.
- Business email compromise, executive impersonation, invoice redirection and payment-authorisation fraud.
- Credential theft, phishing, adversary-in-the-middle attacks, session hijacking and account takeover.
- Social engineering, SIM-swap abuse, malicious insiders and privileged-access misuse.
- Distributed denial of service (DDoS), application-layer exhaustion and attacks on DNS or identity dependencies.
- Exploitation of exposed services, unpatched vulnerabilities, insecure configurations and remote-access pathways.
- Supply-chain compromise, malicious updates, software dependency attacks and managed-service-provider compromise.
- API abuse, broken object-level authorisation, excessive data exposure, weak authentication and automated account creation.
- Cloud control-plane compromise, identity federation weaknesses, exposed storage, secrets leakage and insecure workload permissions.
- ATM, POS, payment-switch, card, instant-payment, SWIFT and correspondent-banking fraud or disruption.
- Database manipulation, data exfiltration, backup destruction, ransomware propagation and integrity attacks.
- Cryptographic key compromise, certificate misuse, HSM misconfiguration and weak recovery procedures.
- AI-enabled phishing, deepfake voice/video, synthetic identity, automated reconnaissance and manipulation of AI-supported workflows.
- Physical intrusion, power/cooling failure, telecom outage, fire, flood, geopolitical disruption and civil emergency.

Threat actors may include financially motivated criminal groups, ransomware affiliates, fraud networks, state-linked actors, hacktivists, insiders, opportunistic attackers and compromised suppliers. Attribution is uncertain; response decisions should rely on evidence and impact, not premature attribution.

### Banking-specific attack surfaces

- Customer channels: web banking, mobile apps, call centres, chat, identity verification and contactless services.
- Payment infrastructure: card issuing/acquiring, ATM networks, POS, ACH, instant payments, RTGS, SWIFT interfaces, clearing and settlement.
- Core banking: deposits, loans, customer records, general ledger, interest calculation and end-of-day processing.
- Treasury and markets: dealing rooms, market data, trading, collateral, securities settlement and liquidity management.
- Corporate banking: host-to-host connections, file transfers, payment factories, APIs, trade finance and cash management.
- Identity and trust: IAM, PAM, MFA, PKI, certificates, HSMs, secrets stores and directory services.
- Data and analytics: warehouses, lakes, data pipelines, model platforms, reporting and regulatory submissions.
- External dependencies: cloud, telecom, electricity, payment processors, card schemes, data providers, software vendors and managed security providers.

## 3. Security principles and architecture

Apply defence in depth, least privilege, secure-by-design, secure defaults, separation of duties, need-to-know, fail-safe design, explicit trust boundaries, continuous verification, cryptographic protection, resilience engineering and evidence-based assurance.

### Zero Trust

Zero Trust is an architecture and operating principle, not a product. Authenticate and authorise each access request using identity, device posture, context, resource sensitivity and policy. Do not treat network location as proof of trust. Segment workloads, constrain service-to-service access, continuously evaluate risk and log decisions.

### Security architecture layers

1. Governance, risk appetite, policies, ownership and assurance.
2. Identity: workforce IAM, customer IAM, MFA, phishing-resistant authentication, PAM, service identities and secrets.
3. Network: segmentation, firewalls, secure DNS, DDoS protection, remote access, east-west controls and egress filtering.
4. Endpoint and workload: EDR/XDR, hardening, application control, patching, container and runtime protection.
5. Application and API: threat modelling, secure SDLC, code review, SAST, DAST, SCA, API authorisation and abuse controls.
6. Data: classification, minimisation, encryption, tokenisation, masking, DLP, retention and secure deletion.
7. Infrastructure: secure configuration, virtualisation, cloud landing zones, Kubernetes, mainframe, databases and storage.
8. Detection and response: central logging, SIEM, SOAR, threat intelligence, incident command, forensics and recovery.
9. Resilience: immutable backups, isolated recovery environments, alternate processing, tested failover and crisis management.
10. Third-party and ecosystem: due diligence, contractual controls, concentration risk, exit plans and joint exercises.

### Cryptography and trust services

Understand symmetric and asymmetric cryptography, hashing, digital signatures, TLS, mutual TLS, PKI, certificate lifecycle, key rotation, envelope encryption, HSMs, tokenisation and secrets management. Protect keys separately from encrypted data. Define key ownership, dual control, split knowledge, backup, rotation, revocation, compromise response and recovery. Plan crypto-agility and post-quantum migration without assuming that every system must migrate on the same timeline.

## 4. Identity, access and privileged operations

- Workforce identity lifecycle: joiner, mover, leaver, contractor and emergency access.
- Customer identity: proofing, authentication, recovery, step-up verification and fraud signals.
- MFA: prefer phishing-resistant FIDO2/WebAuthn or certificate-based approaches for high-risk users and administrators; SMS is a weaker fallback, not an ideal high-assurance factor.
- PAM: vault privileged credentials, broker sessions, record activity, rotate secrets and apply just-in-time access.
- RBAC, ABAC and policy-based access: use role and context carefully; periodically recertify entitlements.
- Service accounts and machine identities: inventory, owner, purpose, scope, expiry, rotation and non-interactive controls.
- Segregation of duties: separate initiation, approval, release, reconciliation and administration for high-risk financial operations.
- Break-glass access: time-bound, monitored, independently approved and reviewed after use.
- Customer account protection: device binding, behavioural signals, transaction risk scoring, payee verification, velocity controls and secure recovery.
- Privileged access analytics: detect unusual access times, privilege escalation, bulk export and abnormal administrative sequences.

## 5. Network, endpoint, application and API security

### Network and infrastructure

Use documented network zones and trust boundaries. Separate internet-facing channels, corporate networks, production, development, management, payment zones, SWIFT-related environments, backup networks and security tooling. Apply deny-by-default rules, controlled egress, secure remote administration, network access control and monitored administrative paths. Avoid flat networks and shared credentials.

### Endpoint and server hardening

- Maintain asset inventory, ownership, business criticality, software bill of materials and configuration baselines.
- Remove unnecessary services, ports, packages, accounts and protocols.
- Apply CIS Benchmarks or equivalent hardened baselines; document exceptions and compensating controls.
- Enforce secure boot, disk encryption, endpoint detection, application allowlisting where appropriate and central policy.
- Patch based on exploitability, exposure, business criticality and known exploitation, not CVSS alone.
- Use vulnerability management with authenticated scanning, remediation SLAs, exception governance and verification.
- Protect administrative interfaces and management planes from ordinary user networks.
- Monitor file integrity, system logs, configuration drift, certificate expiry, backup health and privileged activity.

### Application security and secure SDLC

Threat model business processes and abuse cases before implementation. Apply security requirements in architecture, coding, review, build, deployment and operation. Use peer review, protected branches, signed artefacts, dependency pinning, reproducible builds where feasible, secret scanning, SAST, DAST, SCA, container scanning and infrastructure-as-code scanning. Maintain a vulnerability disclosure and coordinated remediation process.

### API and mobile banking security

Use strong authentication, object- and function-level authorisation, schema validation, rate limits, replay protection, idempotency, transaction signing where appropriate, secure session management, TLS, certificate lifecycle and abuse monitoring. Test business logic, not only technical endpoints. Mobile apps should minimise local secrets, use platform keystores, protect sensitive screens and logs, validate backend authorisation and plan for rooted/jailbroken device risk without relying on client-side controls as the security boundary.

## 6. Data security, privacy and integrity

Classify data by sensitivity and business impact: public, internal, confidential, restricted or a locally defined equivalent. Map data lineage and flows across systems, vendors, jurisdictions, backups and analytics environments.

Controls include encryption at rest and in transit, field-level protection for sensitive attributes, tokenisation, masking, pseudonymisation, DLP, access logging, data minimisation, retention schedules, secure disposal, data quality controls and tested restoration. Protect integrity as well as confidentiality: reconcile transaction records, use tamper-evident audit trails, dual control and independent ledger/settlement checks. Backups must be protected against deletion, encryption and credential compromise.

Privacy governance should cover lawful basis, purpose limitation, data-subject rights, cross-border transfers, retention, processors, breach assessment and privacy impact assessments under applicable law.

## 7. Fraud, payments and financial messaging security

Cybersecurity and fraud risk overlap but are not identical. A payment may be technically authenticated and still be fraudulent because the customer was manipulated.

Key controls:
- Strong customer authentication and risk-based step-up.
- Payee/beneficiary verification and trusted confirmation of changes.
- Dual approval, transaction limits, cooling-off periods and out-of-band verification for high-risk instructions.
- Device intelligence, behavioural analytics, velocity rules and anomaly detection.
- Secure corporate host-to-host channels, file integrity, signing, reconciliation and payment release controls.
- SWIFT Customer Security Controls Framework (CSCF), independent assessment and attestation where applicable.
- Secure API integrations, certificate rotation, message validation and anti-replay controls.
- ATM/POS tamper monitoring, terminal inventory, key management and transaction anomaly detection.
- Incident playbooks for payment recall, beneficiary-bank coordination, card blocking, customer communication and evidence preservation.

## 8. Threat intelligence, vulnerability management and exposure

Build a repeatable cycle: collect, validate, contextualise, prioritise, distribute, act and measure. Sources may include national CSIRTs, CISA advisories and KEV, ENISA, CERT-EU, FS-ISAC, sector ISACs, vendor advisories, MITRE ATT&CK, MISP communities and trusted providers.

Prioritise vulnerabilities using asset criticality, internet exposure, exploit availability, known exploitation, privilege required, attack path, compensating controls and business impact. Maintain an exception register with owner, rationale, expiry and remediation plan. A scanner finding is not proof of exploitability; a clean scan is not proof of security.

## 9. Security operations, detection and incident response

A bank SOC combines people, processes, technology and authority. Its remit should cover 24/7 monitoring for critical services, triage, threat hunting, incident coordination, forensic readiness, escalation and recovery liaison.

### Detection engineering

- Centralise high-value logs from identity, endpoints, network, cloud, databases, payment systems, applications, APIs, security tools and critical suppliers.
- Synchronise clocks and preserve trustworthy timestamps.
- Define use cases tied to threat scenarios and business services.
- Maintain detection-as-code, version control, peer review, test data and regression tests.
- Measure alert precision, coverage, time to detect, investigation quality and blind spots.
- Protect logging pipelines and ensure attackers cannot silently disable or alter evidence.

### Incident lifecycle

1. Prepare: roles, contact trees, playbooks, evidence procedures, tooling, exercises and authority.
2. Detect and validate: establish what happened, affected assets, data, customers and services.
3. Classify: severity, materiality, legal/reporting triggers, systemic implications and safety implications.
4. Contain: isolate affected segments, suspend compromised credentials, stop malicious transactions and preserve evidence.
5. Eradicate: remove persistence, close root causes, rebuild from trusted sources and validate dependencies.
6. Recover: restore services in controlled order, reconcile records, monitor for recurrence and confirm integrity.
7. Communicate: supervisors, law enforcement, customers, counterparties, suppliers, staff and market operators as required.
8. Learn: root-cause analysis, control improvements, scenario updates, loss assessment and board reporting.

Incident command should define a single accountable incident leader, technical lead, business-service owner, legal/compliance lead, communications lead, fraud/payment lead and supplier liaison. Keep an auditable decision log.

### Ransomware and destructive events

Plan for simultaneous loss of production, identity, management tooling, backups and supplier connectivity. Maintain offline or logically isolated immutable backups, clean-room recovery, independent identity recovery, golden images, trusted software sources and tested restoration credentials. Do not assume paying a ransom restores data or removes legal exposure. Recovery decisions require legal, regulatory, law-enforcement, sanctions and insurance review.

## 10. Operational resilience engineering

### Identify important business services

Map services from customer or market outcome backwards through processes, people, applications, infrastructure, data, facilities, suppliers and market utilities. Examples include retail payments, cash access, deposits, lending drawdown, corporate payments, securities settlement, liquidity management and regulatory reporting.

### Business impact analysis

For each service, document:
- Customers, counterparties, market and financial-stability impact.
- Maximum tolerable disruption / impact tolerance.
- Recovery time objective (RTO) and recovery point objective (RPO).
- Minimum service level during disruption.
- Dependencies, single points of failure and concentration.
- Manual workarounds, capacity limits and reconciliation requirements.
- Legal, contractual, regulatory and customer communication obligations.

Do not confuse terms:
- **RTO:** target time to restore a service or system.
- **RPO:** maximum targeted data-loss interval measured in time.
- **MTPD / MAO:** maximum tolerable period of disruption / maximum acceptable outage, as defined by the institution.
- **Impact tolerance:** maximum level of disruption to an important business service before intolerable harm, under the applicable regulatory framework.
- **Service-level objective:** operational performance target; it is not automatically a regulatory impact tolerance.

### Business continuity and disaster recovery

BCP covers continuity of people, process, facilities, communications and suppliers. DR covers restoration of technology, data and infrastructure. Cyber recovery is a specialised discipline for restoring trustworthy operations after compromise, not simply restarting servers.

Design for failure domains: region, availability zone, data centre, network carrier, identity provider, cloud control plane, storage, DNS, power, cooling, payment scheme and key supplier. Redundancy is useful only when failure independence is demonstrated.

### Recovery patterns

- Active-active, active-passive, warm standby and cold recovery.
- Synchronous and asynchronous replication with explicit consistency trade-offs.
- Immutable and offline backups with separate administrative domains.
- Clean-room and isolated recovery environments.
- Alternate processing, manual workarounds and degraded-mode services.
- Data reconciliation, duplicate prevention, idempotent replay and settlement integrity checks.
- Dependency-aware service restoration and controlled return to normal operations.

A failover test that merely moves traffic is insufficient. Verify identity, data integrity, downstream processing, payment reconciliation, capacity, customer access and the ability to fail back safely.

## 11. Third-party, cloud and concentration risk

Map material ICT providers, subcontractors, data locations, service dependencies, exit constraints and substitutability. Assess financial health, security posture, incident history, resilience testing, access control, data handling, encryption, subcontracting, recovery capabilities and concentration risk.

Contracts should address service scope, security requirements, audit/access rights, incident notification, cooperation with regulators, data location and portability, subcontractor controls, resilience tests, business continuity, termination, transition assistance, deletion/return of data and exit support. Contractual rights do not replace independent assurance.

Cloud controls should include landing-zone governance, separate accounts/subscriptions, strong identity, private connectivity where appropriate, key ownership, workload isolation, central audit, configuration policy, backup independence, infrastructure-as-code review and tested exit/recovery plans. Shared responsibility must be explicit for each service model.

## 12. AI, automation and agentic security

AI changes both the threat landscape and the control environment. Risks include prompt injection, data leakage, model theft, insecure plugins/tools, excessive agent permissions, poisoned data, model supply-chain compromise, hallucinated operational instructions and automation bias.

For AI used in fraud, credit, AML, customer support or SOC workflows:
- Define intended use, accountable owner, model risk tier and prohibited actions.
- Restrict tools and permissions; default to read-only and least privilege.
- Require human approval for payments, access changes, account freezes and destructive actions.
- Separate model output from authoritative system state.
- Log prompts, tool calls, retrieved data, decisions, approvals and model versions with privacy controls.
- Test prompt injection, data exfiltration, unsafe tool use, bias, drift and adversarial inputs.
- Apply data minimisation, retention controls, model monitoring and incident procedures.
- Maintain fallback workflows if the model, provider or integration is unavailable.

Agentic security tools can support triage, threat hunting, enrichment, ticket drafting and controlled lab testing. They should not receive unrestricted production credentials or autonomous permission to exploit systems, move funds, disable controls or delete evidence.

## 13. Ethical hacking, penetration testing and red teaming

Testing must be authorised, scoped, time-bounded, risk-assessed and coordinated with system owners. Use isolated labs, test accounts, synthetic data and explicit rules of engagement. Production testing requires formal approvals, rollback plans, safety constraints, emergency stop authority and regulator-specific requirements.

Testing families:
- Vulnerability assessment and configuration review.
- Penetration testing of applications, APIs, networks, cloud and mobile.
- Secure code review and software supply-chain assessment.
- Purple teaming and detection validation.
- Red teaming and threat-led penetration testing (TLPT).
- Social-engineering simulations with safeguards and approved populations.
- Tabletop, crisis-management, BCP, DR and cyber-recovery exercises.
- Third-party and joint ecosystem exercises.

Threat-led programmes include TIBER-EU and national implementations, UK CBEST and STAR-FS. These are controlled, intelligence-led supervisory or sector frameworks, not permission for unapproved testing.

## 14. Banking infrastructure and server security

A modern bank may operate a hybrid estate. Each platform has distinct controls and failure modes.

| Platform / workload | Typical role | Security priorities |
|---|---|---|
| IBM Z / mainframe | Core ledger, high-volume transaction processing | RACF/ACF2/Top Secret controls, privileged separation, dataset protection, SMF audit, cryptographic services, change control, secure batch and recovery |
| Linux / Unix | Middleware, databases, payment gateways, APIs | CIS baseline, SSH hardening, PAM, SELinux/AppArmor, patching, EDR, auditd, secrets and configuration drift |
| Windows Server / Active Directory | Workforce identity, file services, business applications | Tiered administration, protected identity infrastructure, MFA, LAPS, privileged access, event forwarding and recovery forest |
| Database platforms | Customer, account, transaction and risk data | Least privilege, encryption, auditing, separation of duties, masking, backup isolation, query monitoring and integrity checks |
| Virtualisation / private cloud | Consolidated compute and storage | Management-plane isolation, hardened hypervisors, signed images, RBAC, secure templates and tested failover |
| Kubernetes / containers | Microservices and digital channels | RBAC, network policies, admission controls, image signing/scanning, secrets protection, runtime detection, workload identity and cluster isolation |
| Public cloud | Elastic compute, data and managed services | Secure landing zones, IAM, guardrails, key control, private endpoints, cloud posture management, audit and exit strategy |
| HSM / key infrastructure | PIN, payment, certificate and cryptographic key operations | Dual control, split knowledge, tamper resistance, key ceremonies, lifecycle controls, backup and independent audit |
| Payment switch / gateway | Payment routing and authorisation | Network segregation, message integrity, high availability, transaction limits, replay protection, reconciliation and DDoS controls |
| SWIFT-related environment | Financial messaging | CSCF controls, dedicated access paths, strong authentication, monitoring, secure operator workstations and independent attestation |
| ATM / POS estate | Cash and merchant transactions | Physical security, secure boot, application control, terminal keys, patching, tamper detection and estate monitoring |
| Backup and recovery | Restoration after failure or attack | Immutable/offline copies, isolated credentials, clean-room tests, integrity validation and documented recovery order |

No single server operating system is inherently secure. Configuration, identity, patching, network exposure, operational discipline and recovery capability determine actual risk. Mainframe, cloud and open-source systems all require evidence-based control design.

## 15. Frameworks, standards and regulations

Applicability depends on legal entity, location, service, size, licence, market role and supervisory designation. Always verify current consolidated texts, delegated rules, national implementation, regulator guidance and effective dates.

### Global prudential and financial-sector references

- **Basel Committee Principles for Operational Resilience (2021):** governance, operational risk, mapping, third-party dependencies, incident management, resilient ICT, testing and business continuity.
- **Basel Core Principles, Principle 25:** supervisory expectations for operational risk and resilience.
- **BCBS operational risk and resilience consolidated guidelines (2026):** operational risk, resilience and third-party risk modules in the consolidated Basel framework.
- **CPMI-IOSCO Guidance on Cyber Resilience for Financial Market Infrastructures (2016):** governance, identification, protection, detection, response, recovery, testing and situational awareness for FMIs.
- **FSB toolkit for third-party risk management and oversight (2023):** lifecycle, systemic concentration and oversight considerations.
- **SWIFT Customer Security Programme (CSP) / Customer Security Controls Framework (CSCF):** mandatory and advisory controls for institutions using SWIFT, with independent assessment and attestation requirements.
- **FATF Recommendations:** relevant where cyber-enabled financial crime, AML/CFT, sanctions evasion, virtual assets and suspicious activity intersect.

### European Union and Italy

- **DORA — Regulation (EU) 2022/2554:** applicable from 17 January 2025. Covers ICT risk management, incident classification/reporting, resilience testing, ICT third-party risk and information sharing for in-scope financial entities. Critical ICT third-party providers are subject to an EU oversight framework.
- **DORA Level 2 measures:** technical standards and delegated regulations on incident reporting, registers of information, testing, subcontracting and oversight. Check current consolidated texts and supervisory materials.
- **NIS2 — Directive (EU) 2022/2555:** cross-sector cybersecurity framework. DORA is the sector-specific lex specialis for overlapping financial-sector requirements, while certain horizontal coordination and crisis-management provisions may remain relevant.
- **CER — Directive (EU) 2022/2557:** resilience of critical entities and horizontal cooperation; determine the interaction with financial-sector-specific DORA requirements.
- **GDPR — Regulation (EU) 2016/679:** personal-data security, breach notification, processor obligations and data-subject rights.
- **PSD2 and applicable payment rules:** strong customer authentication and secure communication requirements, as amended and supplemented by applicable EU rules.
- **Italy:** DORA implementation and supervisory responsibilities involve Banca d'Italia, CONSOB, IVASS and COVIP according to entity type; NIS2 was transposed through Legislative Decree 138/2024. Verify current national decrees, regulator communications and scope for each entity.

### United Kingdom

- FCA/PRA operational resilience rules and supervisory statements.
- PRA SS1/21 and FCA PS21/3: important business services, impact tolerances, mapping and testing.
- UK CBEST and STAR-FS: threat-led testing approaches for financial institutions.
- UK GDPR and Data Protection Act 2018.
- NCSC guidance, Cyber Assessment Framework and sector-specific supervisory expectations.

### United States

- GLBA Safeguards Rule and applicable federal banking agency requirements.
- Interagency guidance on third-party relationships and information security.
- FFIEC IT Examination Handbook and Cybersecurity Resource Guide, subject to current status.
- NYDFS 23 NYCRR 500 for covered entities.
- State privacy, breach-notification and consumer-protection laws.
- SEC, CFTC, Federal Reserve, OCC, FDIC and other agency rules according to the institution and activity.
- PCI DSS 4.0.1 for entities in the payment-card data environment; PCI DSS is an industry security standard, not a general banking licence.

### Asia-Pacific and other jurisdictions

- Singapore MAS Technology Risk Management Guidelines and applicable MAS Notices.
- Hong Kong HKMA Supervisory Policy Manual modules on technology and cyber risk, including CFI where applicable.
- Australia APRA CPS 230 Operational Risk Management and CPS 234 Information Security.
- Japan FSA cybersecurity guidance for financial institutions.
- India RBI directions and circulars on IT governance, risk, controls, assurance and cyber resilience, as applicable to entity type.
- UAE Central Bank information security and operational-risk requirements; verify current rulebook and entity scope.
- Saudi Central Bank Cyber Security Framework and relevant operational-risk rules.
- South Africa, Brazil, Canada and other jurisdictions: map local banking supervisor, privacy regulator, critical-infrastructure and payment-system requirements rather than assuming a global standard applies uniformly.

### Technical and management standards

- ISO/IEC 27001:2022 — information security management system requirements.
- ISO/IEC 27002:2022 — information security controls.
- ISO/IEC 27005 — information security risk management.
- ISO/IEC 27017 and 27018 — cloud security and protection of personal data in public clouds.
- ISO/IEC 27035 — information security incident management.
- ISO 22301:2019 — business continuity management systems.
- ISO 31000 — risk management guidelines.
- ISO/IEC 27701 — privacy information management.
- NIST Cybersecurity Framework 2.0 — Govern, Identify, Protect, Detect, Respond and Recover.
- NIST SP 800-53 — security and privacy controls.
- NIST SP 800-61 — computer security incident handling.
- NIST SP 800-207 — Zero Trust Architecture.
- NIST SP 800-218 — Secure Software Development Framework (SSDF).
- CIS Critical Security Controls v8.1 and CIS Benchmarks.
- COBIT 2019 — governance and management of enterprise information and technology.
- ITIL 4 — service management practices.
- CSA Cloud Controls Matrix — cloud control framework.
- MITRE ATT&CK — adversary tactics and techniques knowledge base.
- OWASP ASVS, MASVS, API Security Top 10 and Top 10 for LLM Applications.
- PCI DSS 4.0.1 — payment-card security requirements.

**Important distinction:** ISO certification, SOC reports, PCI validation, regulatory compliance and penetration-test results are different forms of assurance. A SOC 2 report is an attestation, not an ISO-style certification. A certificate does not prove that a bank is secure or resilient.

## 16. Testing, assurance and control validation

Use a risk-based assurance portfolio:
- Asset discovery and attack-surface management.
- Vulnerability scanning and configuration compliance.
- Penetration testing and application security testing.
- Red-team and purple-team exercises.
- Threat-led penetration testing where required.
- Cloud, container, API, mobile and mainframe reviews.
- Backup restore, disaster recovery and cyber-recovery tests.
- Supplier assurance and exit tests.
- Crisis simulation and sector-wide exercises.
- Independent audit, control testing and remediation validation.

Record scope, assumptions, test window, approvals, exclusions, evidence, severity, business impact, remediation owner, due date, retest result and residual risk. Avoid vanity metrics such as number of scans or vulnerabilities closed without exposure and risk context.

## 17. Open-source security projects and repositories

Open-source tools are building blocks, not turnkey bank security programmes. Review maintenance, threat model, dependencies, licence, support, data handling, scalability, integration and production suitability before adoption. The list below is a discovery map; repository inclusion is not a security audit or endorsement.

### SIEM, XDR and endpoint visibility

- [Wazuh](https://github.com/wazuh/wazuh) — endpoint security monitoring, log analysis, configuration assessment and compliance-oriented capabilities.
- [osquery](https://github.com/osquery/osquery) — operating-system telemetry exposed through SQL tables.
- [Velociraptor](https://github.com/Velocidex/velociraptor) — endpoint visibility, incident response and digital forensics.
- [Security Onion](https://github.com/Security-Onion-Solutions/securityonion) — integrated network security monitoring and threat-hunting distribution.
- [OpenSearch](https://github.com/opensearch-project/OpenSearch) — search and analytics infrastructure; security capabilities and edition boundaries must be reviewed.
- [Graylog](https://github.com/Graylog2/graylog2-server) — log management; review current licensing and edition terms.

### Network detection and response

- [Zeek](https://github.com/zeek/zeek) — network security monitoring and protocol analysis.
- [Suricata](https://github.com/OISF/suricata) — network IDS/IPS and security monitoring.
- [Snort 3](https://github.com/snort3/snort3) — network intrusion detection and prevention.
- [Arkime](https://github.com/arkime/arkime) — network packet capture and session analysis.
- [CrowdSec](https://github.com/crowdsecurity/crowdsec) — collaborative behaviour-based security engine and remediation components.
- [Tetragon](https://github.com/cilium/tetragon) — eBPF-based runtime security observability and enforcement.

### Threat intelligence, case management and SOAR

- [MISP](https://github.com/MISP/MISP) — threat-intelligence sharing and structured indicators.
- [OpenCTI](https://github.com/OpenCTI-Platform/opencti) — cyber threat intelligence knowledge platform.
- [TheHive](https://github.com/TheHive-Project/TheHive) — security incident case management; verify current repository activity, edition and licensing before selection.
- [Shuffle](https://github.com/Shuffle/Shuffle) — security workflow automation and SOAR.
- [Cortex](https://github.com/TheHive-Project/Cortex) — observable analysis and response automation; verify compatibility and maintenance.
- [Yeti](https://github.com/yeti-platform/yeti) — threat-intelligence management and observables.

### Vulnerability, code and software supply-chain security

- [Greenbone Community Edition](https://github.com/greenbone) — vulnerability management components.
- [Nuclei](https://github.com/projectdiscovery/nuclei) — template-based vulnerability and exposure testing; use only against explicitly authorised targets.
- [OWASP ZAP](https://github.com/zaproxy/zaproxy) — web application security testing.
- [Semgrep](https://github.com/semgrep/semgrep) — static analysis and code security.
- [Trivy](https://github.com/aquasecurity/trivy) — vulnerability, misconfiguration, secret and software-component scanning.
- [Gitleaks](https://github.com/gitleaks/gitleaks) — secret detection in repositories and files.
- [Checkov](https://github.com/bridgecrewio/checkov) — infrastructure-as-code security analysis.
- [Dependency-Track](https://github.com/DependencyTrack/dependency-track) — software composition and SBOM risk tracking.
- [Syft](https://github.com/anchore/syft) and [Grype](https://github.com/anchore/grype) — SBOM generation and vulnerability matching.
- [Cosign](https://github.com/sigstore/cosign) and [Sigstore](https://github.com/sigstore) — software artefact signing and verification.
- [Falco](https://github.com/falcosecurity/falco) — runtime threat detection for hosts and containers.

### Detection content, malware and forensic utilities

- [Sigma](https://github.com/SigmaHQ/sigma) — portable detection-rule format and community rules.
- [YARA](https://github.com/VirusTotal/yara) — pattern matching for malware research and classification.
- [Volatility 3](https://github.com/volatilityfoundation/volatility3) — memory forensics framework.
- [Plaso](https://github.com/log2timeline/plaso) — forensic timeline generation.
- [The Sleuth Kit](https://github.com/sleuthkit/sleuthkit) — digital forensic analysis.
- [DFIR IRIS](https://github.com/dfir-iris/iris-web) — collaborative incident-response case management.

### Ethical testing and adversary emulation

- [MITRE CALDERA](https://github.com/mitre/caldera) — automated adversary emulation for controlled environments.
- [Atomic Red Team](https://github.com/redcanaryco/atomic-red-team) — small, mapped tests for validating defensive controls.
- [Stratus Red Team](https://github.com/DataDog/stratus-red-team) — cloud attack-technique simulations for authorised test environments.
- [Prelude Operator](https://github.com/preludeorg) — adversary emulation and security validation ecosystem; review current terms and editions.
- [Metasploit Framework](https://github.com/rapid7/metasploit-framework) — penetration-testing framework for authorised labs and assessments.
- [BloodHound CE](https://github.com/SpecterOps/BloodHound) — identity and Active Directory attack-path analysis for defensive exposure review.

These tools can be dual-use. Do not run them against a bank, supplier, customer, public IP range or production service without written authorisation, scope, rules of engagement and emergency contacts. Do not deploy autonomous exploitation agents in production.

### AI and agent security

- [garak](https://github.com/NVIDIA/garak) — LLM vulnerability scanner and robustness testing.
- [promptfoo](https://github.com/promptfoo/promptfoo) — prompt and model evaluation, red-team testing and regression checks.
- [PyRIT](https://github.com/Azure/PyRIT) — framework for assessing generative-AI system risks.
- [Giskard](https://github.com/Giskard-AI/giskard) — testing and evaluation for AI/ML systems.
- [Inspect AI](https://github.com/UKGovernmentBEIS/inspect_ai) — evaluation framework for AI systems.
- [OWASP GenAI Security Project](https://github.com/OWASP/www-project-top-10-for-large-language-model-applications) — risks and guidance for LLM applications.

Agentic security architecture should use sandboxed execution, scoped credentials, allowlisted tools, human approval gates, immutable audit logs, rate limits, budget limits and kill switches.

## 18A. Open-source licences and procurement review

A public GitHub repository is not automatically open source, production-ready, secure or free of commercial obligations. Before adopting a tool in a bank, review the exact licence file and version, dependencies, plugins, container images, documentation, trademark terms, support model and any separate enterprise edition.

- **MIT and BSD 2-/3-Clause:** permissive licences that generally allow reuse, modification and distribution subject to preserving notices and disclaimers.
- **Apache License 2.0:** permissive licence with express patent-grant and notice requirements; review patent termination and attribution provisions.
- **GPL-2.0 / GPL-3.0:** copyleft licences. Distribution of modified or combined covered software can trigger source and licence obligations. GPLv3 includes additional provisions not present in GPLv2.
- **AGPL-3.0:** network-use provision can require offering corresponding source to users interacting with a modified covered programme over a network. This matters when offering a modified tool as a hosted service.
- **MPL-2.0:** file-level copyleft; modifications to MPL-covered files have source-disclosure obligations when distributed, while separate files may be under other terms.
- **Elastic License, SSPL and other source-available terms:** do not assume these are OSI-approved open-source licences. Review the exact restrictions, especially managed service and SaaS use.
- **Commercial, dual or custom licences:** check seat, node, telemetry, retention, support, redistribution, embedding, managed-service and audit restrictions.

For bank procurement, maintain a software bill of materials (SBOM), licence inventory, approved-source policy, vulnerability disclosure process, dependency update plan, provenance and signature verification, support/exit strategy and legal approval for high-impact deployments. Internal use, modification, redistribution and providing a hosted service can produce different obligations. This section is a technical procurement checklist, not legal advice.

## 18. Open-source catalogues and security communities

- [Awesome Security](https://github.com/sbilly/awesome-security) — broad curated security resource list.
- [Awesome Incident Response](https://github.com/meirwah/awesome-incident-response) — incident-response tools and resources.
- [Awesome Threat Intelligence](https://github.com/hslatman/awesome-threat-intelligence) — threat-intelligence references.
- [Awesome SOC](https://github.com/cyb3rxp/awesome-soc) — security operations resources.
- [OWASP](https://owasp.org/) — application security community and projects.
- [CNCF Security TAG](https://github.com/cncf/tag-security) — cloud-native security guidance.
- [OpenSSF](https://openssf.org/) — open-source software supply-chain security.
- [MITRE ATT&CK](https://attack.mitre.org/) — adversary behaviour knowledge base.
- [CISA Known Exploited Vulnerabilities](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) — prioritisation input for known exploited flaws.
- [FIRST](https://www.first.org/) — incident response and security teams community.
- [FS-ISAC](https://www.fsisac.com/) — financial-sector information sharing and analysis.
- [ENISA](https://www.enisa.europa.eu/) — European cybersecurity agency and guidance.
- [NCSC UK](https://www.ncsc.gov.uk/) — technical guidance and threat advisories.
- [CISA](https://www.cisa.gov/) — alerts, advisories, KEV and resilience resources.

## 19. Banking initiatives, programmes and real-world examples

Distinguish a live supervisory programme, a mandatory industry control framework, a bank's internal programme, a public case study and a research exercise. Do not describe a pilot as a production service or infer that a bank is secure because it publishes a cyber programme.

- **SWIFT Customer Security Programme:** global baseline for securing SWIFT-connected environments, control attestations and ecosystem assurance.
- **FS-ISAC:** financial-sector threat sharing, exercises and incident lessons across member institutions.
- **TIBER-EU:** ECB-developed threat-intelligence-led ethical red teaming, updated for alignment with DORA TLPT technical standards.
- **UK CBEST and STAR-FS:** threat-led assessments used in the UK financial supervisory context.
- **Eurosystem Cyber Resilience Strategy:** resilience expectations and coordination for financial market infrastructures and payment systems.
- **Sheltered Harbor:** US financial-sector initiative focused on secure data vaulting and recovery of customer account information after severe destructive events.
- **Financial Stability Board third-party risk work:** common approaches to managing systemic and concentration risks in external ICT providers.
- **BIS/CPMI-IOSCO cyber resilience work:** guidance for FMIs and, in 2026, consultative work on practical cyber-resilience considerations and third-party dependencies.
- **Bank of England operational resilience programme:** important business services, impact tolerances, mapping, testing and supervisory assessment.
- **Italian financial-sector cyber supervision:** Banca d'Italia, CONSOB, IVASS and COVIP roles under the applicable DORA and national framework; check institution-specific remit.

Useful public references:
- [SWIFT CSP](https://www.swift.com/myswift/customer-security-programme)
- [FS-ISAC resilience lessons](https://www.fsisac.com/knowledge/resilience/resilience-lessons-from-incidents-and-exercises)
- [ECB TIBER-EU](https://www.ecb.europa.eu/paym/cyber-resilience/tiber-eu/html/index.en.html)
- [Bank of England operational resilience](https://www.bankofengland.co.uk/financial-stability/operational-resilience-of-the-financial-sector)
- [BIS operational risk and resilience](https://www.bis.org/committees/bcbs/basel-consolidated-guidelines/module/orr)
- [BIS CPMI-IOSCO cyber resilience](https://www.bis.org/committees/cpmi/overviewpubl/d146.htm)
- [Sheltered Harbor](https://shelteredharbor.org/)

### Publicly documented bank programmes and case studies

These examples are useful for studying governance, architecture and operating-model choices. Public disclosures are self-reported and do not constitute independent assurance or evidence that every control is effective.

- **DBS Group — Tech Future Town / R.I.S.E. (2025–2026):** DBS describes a three-year technology blueprint anchored on Resilience, Innovation, Security and Efficiency, with Predict–Prevent–Detect–Recover as a resilience model. Its public materials discuss mainframe transformation, technology-risk governance, observability, incident management, recovery drills, third-party controls, cyber hygiene and security certifications. Study the [2025 CIO statement](https://www.dbs.com/annualreports/2025/cio-statement.html), [CRO statement](https://www.dbs.com/annualreports/2025/cro-statement.html) and [technology resilience report](https://www.dbs.com/annualreports/2025/i/pdf/DBS_SR2025.pdf).
- **OCBC — whole-of-organisation cybersecurity programme:** OCBC publicly describes a Review–Transform–React model covering framework reviews, security monitoring, vulnerability assessment, penetration testing, cyber tabletop exercises, adversarial simulations, cyber-range activity and disaster-recovery tests. See [OCBC's cybersecurity programme](https://www.ocbc.com/group/sustainability/responsible-business/our-cybersecurity-programme).
- **JPMorgan Chase — Information Security Program:** Its annual-report disclosures describe global cyber operations, monitoring, incident response, technology governance and controls, third-party risk, employee awareness and simulation exercises. Use the [annual-report archive](https://www.jpmorganchase.com/ir/annual-report) and read the relevant cybersecurity-risk and information-security-program sections for the reporting year.
- **Italy — CERTFin and financial-sector coordination:** The IMF's 2026 Italy financial-sector cyber-risk technical note describes cooperation between ACN and CERTBI, the CERTFin coordination environment, sectoral CSIRTs, information sharing, system-wide exercises and supervisory coordination. See the [IMF technical note](https://www.elibrary.imf.org/view/journals/002/2026/240/article-A001-en.xml).
- **United States — community and regional institutions:** Smaller banks should evaluate proportionate shared capabilities such as sector threat-sharing, managed detection and response, secure cloud services, incident-response retainers, tested backup services and joint exercises. The [CSBS threat-intelligence fact sheet](https://www.csbs.org/sites/default/files/other-files/Threat%20Intelligence%20Fact%20Sheet%2010-2025.pdf) notes FS-ISAC's Critical Notification Only Participant programme for qualifying US institutions with less than USD 1 billion in assets. Confirm current eligibility and terms directly with FS-ISAC.
- **OCC — systemic oversight and threat sharing:** The OCC's [Cybersecurity and Financial System Resilience Report 2025/2026](https://www.occ.gov/publications-and-resources/publications/cybersecurity-and-financial-system-resilience/files/pub-2026-cybersecurity-report.pdf) is a supervisory perspective on emerging threats, information sharing and systemic operational risk. Verify the current report edition and publication date before citing statistics.

## 20. Sanctions, financial crime and cyber-enabled sanctions risk

Sanctions are legal restrictions imposed by competent authorities, not a cybersecurity control framework. Cyber incidents can intersect with sanctions through ransomware payments, designated actors, compromised counterparties, prohibited services, blocked property and evasion networks.

A bank should:
- Identify the applicable UN, EU, US OFAC, UK OFSI and domestic sanctions regimes based on jurisdiction, nexus, entity and transaction.
- Screen customers, beneficial owners, counterparties, vessels, wallets and payment messages using legally appropriate data and documented matching rules.
- Investigate potential matches, document false-positive resolution and escalate confirmed or unresolved cases under policy.
- Assess ransomware demands, wallet addresses, intermediaries and service providers with legal and sanctions specialists before any payment or facilitation decision.
- Monitor trade finance, correspondent banking, nested relationships, opaque ownership and unusual payment routing for sanctions-evasion indicators.
- Maintain audit trails, escalation, reporting and record-retention controls.
- Test sanctions screening systems, data quality, update latency, name matching, transliteration, ownership/control rules and alert disposition.

Do not use routing, intermediaries, shell entities, crypto conversion, false documentation or altered payment messages to evade sanctions. This guide does not provide evasion methods. For operational use, consult official consolidated lists, legal counsel and competent authorities:
- [UN Security Council Consolidated List](https://main.un.org/securitycouncil/en/content/un-sc-consolidated-list)
- [OFAC Sanctions List Service](https://ofac.treasury.gov/sanctions-list-service)
- [EU Sanctions Map](https://www.sanctionsmap.eu/)
- [UK Sanctions List](https://www.gov.uk/government/publications/the-uk-sanctions-list)
- [OFSI](https://www.gov.uk/government/organisations/office-of-financial-sanctions-implementation)
- [FATF](https://www.fatf-gafi.org/)

## 21. Metrics, KRIs and resilience economics

Metrics must have definitions, owners, thresholds, data lineage, reporting frequency and escalation rules. Useful measures include:
- Critical-service availability and service-level attainment.
- Number and duration of service disruptions; customer and transaction impact.
- RTO/RPO test attainment and actual recovery performance.
- Backup restore success, immutable-copy coverage and clean recovery validation.
- Mean time to detect, acknowledge, contain, eradicate and recover.
- Critical asset inventory coverage and unknown asset count.
- Privileged accounts with MFA/PAM coverage and access recertification completion.
- Critical vulnerabilities past remediation SLA, weighted by exposure and exploitation.
- EDR/logging coverage, telemetry freshness and detection test pass rate.
- Phishing-resistant MFA coverage for privileged and high-risk users.
- Third-party critical service mapping, concentration, overdue findings and exit-plan test coverage.
- Major incident reporting timeliness and post-incident action closure.
- Fraud loss, account takeover rate, authorised push-payment loss and false-positive rate.
- Change failure rate, emergency change ratio and production rollback frequency.

Illustrative formulas:
- **Service availability** = (Agreed service time − unplanned unavailable time) / agreed service time.
- **RTO attainment** = recovery tests meeting RTO / total relevant recovery tests.
- **RPO attainment** = recovery tests meeting RPO / total relevant recovery tests.
- **MTTD** = time from incident occurrence or first observable evidence to detection, using a defined measurement convention.
- **MTTR** is ambiguous; define whether it means mean time to respond, repair, restore or recover.
- **Critical vulnerability overdue rate** = overdue critical/high findings / total open critical/high findings.
- **Third-party concentration** = critical service exposure dependent on a provider or correlated provider group, measured with an institution-defined denominator.

Do not optimise a single metric in isolation. Low incident counts can indicate weak detection. High patch closure rates can conceal poor prioritisation. High availability can coexist with unsafe recovery or data-integrity failures.

## 22. Governance, accountability and operating model

Board and senior management own the risk appetite and oversight; they cannot delegate accountability to the CISO or a vendor. Typical roles include:
- Board risk committee and executive risk committee.
- Chief Information Security Officer (CISO).
- Chief Information Officer / Chief Technology Officer.
- Chief Risk Officer and operational-risk function.
- Chief Operating Officer and business-service owners.
- Data protection officer, privacy and legal teams.
- Fraud, AML, sanctions and financial-crime teams.
- Business continuity and crisis management.
- Internal audit and independent assurance.
- SOC, CSIRT, threat intelligence and digital forensics.
- Procurement, vendor risk and third-party oversight.

Use the three-lines model carefully: first-line service and technology owners operate controls; second-line risk/compliance challenge and monitor; third-line internal audit independently assures. Security teams may advise and operate controls but must not become the sole owner of business resilience.

## 23. Skills, roles and certifications

Professional certifications are signals of knowledge and experience, not proof of competence or regulatory approval. Choose based on role, experience, employer recognition, exam prerequisites, maintenance and cost.

### Security leadership, audit and governance

- CISSP — broad security architecture, engineering and management; experience requirements apply.
- CISM — security management and governance.
- CISA — IT audit, control and assurance.
- CRISC — IT risk and control.
- ISO/IEC 27001 Lead Implementer / Lead Auditor — ISMS implementation or audit training; provider and accreditation quality vary.
- COBIT Foundation / Design and Implementation — IT governance.

### Technical security and operations

- CompTIA Security+, CySA+, PenTest+ — foundational and intermediate pathways.
- GIAC GSEC, GCIA, GCIH, GPEN, GREM and related tracks — specialised technical certifications; check current syllabus and cost.
- OSCP — practical penetration testing; only pursue with a clear authorised-testing career path.
- CCSP — cloud security.
- AWS Certified Security – Specialty, Microsoft SC-100 / SC-200 / AZ-500 and Google Cloud security credentials — platform-specific skills.
- Kubernetes CKS — Kubernetes security.
- Splunk, Microsoft Sentinel and vendor SIEM/SOAR certifications — product-specific operations.

### Resilience, continuity and payments

- CBCI — business continuity management.
- ISO 22301 Lead Implementer / Lead Auditor.
- DORA, TIBER-EU, TLPT and SWIFT CSP training from recognised providers where relevant.
- PCI Professional (PCIP) and Qualified Security Assessor (QSA) pathways for payment-card assurance; eligibility and role requirements apply.

### Professional bodies and skills frameworks

- (ISC)², ISACA, CompTIA, SANS/GIAC, BCI, ISO-accredited training providers, FIRST, CREST, OWASP, Cloud Security Alliance and relevant national cyber agencies.
- NICE Workforce Framework for Cybersecurity and ENISA ECSF for role and skill mapping.

## 24. Books and authoritative reading

Prefer the latest edition and official publisher or institutional copy. Do not assume a book is free because an excerpt or old PDF appears online.

### Security engineering and architecture
- *Security Engineering* — Ross Anderson.
- *The Practice of Network Security Monitoring* — Richard Bejtlich.
- *Threat Modeling: A Practical Guide for Development Teams* — Izar Tarandach and Matthew Coles.
- *Designing Secure Software* — Loren Kohnfelder.
- *Computer Security: Principles and Practice* — William Stallings and Lawrie Brown.

### Incident response and forensics
- *Incident Response & Computer Forensics* — Jason T. Luttgens, Matthew Pepe and Kevin Mandia.
- *The Practice of Digital Forensics* — relevant current academic and practitioner texts.
- *Blue Team Handbook: Incident Response Edition* — Don Murdoch.

### Operational resilience, continuity and risk
- *Business Continuity Management: A Practical Guide* — relevant current BCI publications.
- *Operational Risk Management* — selected current academic and practitioner references.
- Basel Committee, FSB, CPMI-IOSCO, EBA, ECB and Bank of England publications should be treated as primary reading, not optional supplements.

## 25. Free courses, video learning and labs

Availability and free tiers change. Check enrolment conditions, region, certificate fees and lab restrictions.

- [CISA Training](https://www.cisa.gov/resources-tools/training) — public cybersecurity and critical-infrastructure training.
- [NIST Cybersecurity Framework resources](https://www.nist.gov/cyberframework) — framework guidance and implementation resources.
- [Cisco Networking Academy](https://www.netacad.com/) — networking and cybersecurity learning paths; course availability varies.
- [OpenLearn](https://www.open.edu/openlearn/) — free introductory computing and security courses.
- [Coursera cybersecurity catalogue](https://www.coursera.org/browse/information-technology/security) — audit/free access may vary by course; certificates often cost extra.
- [edX cybersecurity courses](https://www.edx.org/learn/cybersecurity) — audit options and paid certificates vary.
- [Microsoft Learn Security](https://learn.microsoft.com/en-us/training/browse/?products=security) — free role-based cloud and identity learning.
- [AWS Skill Builder](https://skillbuilder.aws/) — free and paid cloud-security learning paths.
- [Google Cloud Skills Boost](https://www.cloudskillsboost.google/) — selected free labs and paid subscriptions.
- [PortSwigger Web Security Academy](https://portswigger.net/web-security) — free web-security lessons and authorised interactive labs.
- [OWASP WebGoat](https://github.com/WebGoat/WebGoat) and [Juice Shop](https://github.com/juice-shop/juice-shop) — intentionally vulnerable applications for isolated training.
- [TryHackMe](https://tryhackme.com/) and [Hack The Box Academy](https://academy.hackthebox.com/) — free and paid labs; use within platform rules.
- [Blue Team Labs Online](https://blueteamlabs.online/) — defensive investigation practice with free and paid content.
- [CyberDefenders](https://cyberdefenders.org/) — blue-team and DFIR labs.
- [MITRE ATT&CK training and resources](https://attack.mitre.org/resources/) — adversary-behaviour knowledge and training material.
- [SANS Cyber Aces](https://www.sans.org/cyberaces/) — introductory cybersecurity learning resources; availability may vary.
- [YouTube: John Hammond](https://www.youtube.com/@_JohnHammond), [LiveOverflow](https://www.youtube.com/@LiveOverflow), [Computerphile](https://www.youtube.com/user/Computerphile), [Black Hills Information Security](https://www.youtube.com/@BlackHillsInformationSecurity), [Microsoft Security](https://www.youtube.com/@MicrosoftSecurity) and [CISA](https://www.youtube.com/@CISAgov) — educational content; videos are not a substitute for controlled labs or standards.

## 26. Practical learning roadmap

1. **Foundations:** TCP/IP, DNS, HTTP, Linux, Windows, identity, cryptography, databases and basic scripting.
2. **Security principles:** threat modelling, access control, secure configuration, vulnerability management and secure SDLC.
3. **Blue team:** log analysis, SIEM, endpoint telemetry, network detection, incident triage and threat intelligence.
4. **Application and cloud:** API security, web/mobile testing, cloud IAM, containers, Kubernetes and supply-chain security.
5. **Banking systems:** payment lifecycle, core banking, SWIFT, card infrastructure, fraud, settlement and data integrity.
6. **Risk and regulation:** Basel operational resilience, DORA, NIST CSF, ISO 27001, third-party risk and evidence-based assurance.
7. **Resilience engineering:** BIA, critical-service mapping, BCP, DR, cyber recovery, scenario testing and crisis management.
8. **Specialisation:** threat intelligence, digital forensics, red teaming, security architecture, cloud security, operational resilience or cyber risk leadership.

### Capstone exercises

- Draw an end-to-end retail payment service map and identify critical dependencies, trust boundaries and failure modes.
- Build a small isolated SOC lab with Wazuh, Zeek or Suricata, Sigma and sample logs; write and test detections.
- Conduct a threat model for a fictional mobile-banking API using OWASP ASVS and API Security Top 10.
- Design a privileged-access model for a fictional core banking environment, including emergency access and dual control.
- Write a ransomware incident playbook with service prioritisation, evidence handling, communications and recovery gates.
- Build a BIA and dependency map for instant payments; define impact tolerance, RTO, RPO and manual workarounds.
- Test immutable backup restoration in a lab and verify transaction-level integrity after recovery.
- Run a tabletop exercise involving cloud-provider outage, payment disruption and third-party communication failure.
- Create a third-party ICT risk register and concentration analysis for a bank using multiple cloud and SaaS providers.
- Map DORA requirements to controls, owners, evidence, testing and remediation for a fictional EU financial entity.

## 27. Research, news and professional information sources

- [BIS](https://www.bis.org/) — banking supervision, operational resilience, FMI and cyber risk.
- [FSB](https://www.fsb.org/) — financial stability and third-party risk.
- [EBA](https://www.eba.europa.eu/) — EU banking supervision and operational resilience.
- [ECB cyber resilience](https://www.ecb.europa.eu/paym/cyber-resilience/html/index.en.html) — Eurosystem and financial infrastructure.
- [ENISA Threat Landscape](https://www.enisa.europa.eu/topics/cyber-threats/threat-landscape) — European threat reporting.
- [CISA Advisories and Alerts](https://www.cisa.gov/news-events/cybersecurity-advisories) — vulnerabilities and threat activity.
- [CISA KEV](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) — known exploited vulnerabilities.
- [NCSC UK](https://www.ncsc.gov.uk/section/keep-up-to-date) — advisories and guidance.
- [CERT-EU](https://cert.europa.eu/) — EU institutions and bodies threat intelligence.
- [FS-ISAC](https://www.fsisac.com/) — financial-sector threat intelligence and resilience.
- [FIRST](https://www.first.org/) — incident-response coordination and standards.
- [MITRE ATT&CK](https://attack.mitre.org/) — tactics, techniques and procedures.
- [The Record](https://therecord.media/), [KrebsOnSecurity](https://krebsonsecurity.com/), [BleepingComputer](https://www.bleepingcomputer.com/) and [Dark Reading](https://www.darkreading.com/) — specialist reporting; verify claims against primary sources.
- [Banca d'Italia cyber security](https://www.bancaditalia.it/focus/cybersicurezza/index.html) — Italian financial-sector cyber risk and supervisory context.

### Current threat reporting and financial-sector news desks

Use primary sources first and treat vendor reports as telemetry from a particular customer base, not as a complete census of global incidents.

- [ENISA Finance Threat Landscape](https://www.enisa.europa.eu/topics/cybersecurity-of-critical-sectors/finance) — EU finance-sector threat analysis and reports.
- [OCC Cybersecurity and Financial System Resilience](https://www.occ.treas.gov/publications-and-resources/publications/cybersecurity-and-financial-system-resilience/index-cybersecurity-and-financial-system-resilience-report.html) — US banking-sector supervisory analysis.
- [FS-ISAC newsroom](https://www.fsisac.com/newsroom) and [threat intelligence](https://www.fsisac.com/what-we-do/intelligence) — financial-sector intelligence, sector trends and resilience updates.
- [CISA advisories](https://www.cisa.gov/news-events/cybersecurity-advisories) and [KEV catalogue](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) — official alerts and known exploited vulnerabilities.
- [Banca d'Italia cybersecurity](https://www.bancaditalia.it/focus/cybersicurezza/index.html) — Italian banking and financial-sector cyber risk.
- [The Record](https://therecord.media/), [KrebsOnSecurity](https://krebsonsecurity.com/), [BleepingComputer](https://www.bleepingcomputer.com/), [Dark Reading](https://www.darkreading.com/) and [SecurityWeek](https://www.securityweek.com/) — specialist reporting; corroborate incidents with regulators, affected institutions or incident-response reports.
- [IBM X-Force](https://www.ibm.com/reports/threat-intelligence), [Mandiant](https://www.mandiant.com/resources/reports), [Verizon DBIR](https://www.verizon.com/business/resources/reports/dbir/) and [CrowdStrike Global Threat Report](https://www.crowdstrike.com/global-threat-report/) — commercial threat research; read methodology, sample coverage and conflicts of interest.

## 28. Risk register blueprint

A useful bank cyber and resilience register should contain:
- Risk ID, title, description and risk taxonomy.
- Critical service, process, asset, data and legal entity.
- Threat actor / hazard, vulnerability, control weakness and causal pathway.
- Inherent likelihood and impact with documented scale.
- Existing preventive, detective, responsive and recovery controls.
- Control owner, evidence, design assessment and operating-effectiveness result.
- Residual risk, risk appetite, tolerance and escalation trigger.
- Third-party, geographic, technology and concentration dependencies.
- Remediation action, accountable executive, budget, target date and validation.
- Scenario linkage, incident history, loss estimate and regulatory reporting status.

## 29. Minimum viable bank cybersecurity and resilience blueprint

A proportionate baseline for a bank or regulated financial institution should include:
1. Board-approved cyber and operational-resilience strategy with clear risk appetite.
2. Complete inventory of critical services, ICT assets, data and third-party dependencies.
3. Documented network and identity architecture with least privilege and strong authentication.
4. Secure configuration, vulnerability and patch management with risk-based prioritisation.
5. Secure SDLC, API security, software supply-chain controls and change governance.
6. Central logging, 24/7 monitoring for critical services and tested incident response.
7. Payment and fraud controls, including dual control, reconciliation and transaction monitoring.
8. Data classification, encryption, key management, privacy and retention controls.
9. Third-party due diligence, contract controls, concentration assessment and exit planning.
10. Tested BCP, DR, immutable backups and clean cyber recovery.
11. Scenario-based resilience testing and independent assurance.
12. Regulatory mapping, incident notification procedures and evidence retention.
13. Staff awareness, role-specific training and privileged-user exercises.
14. Lessons-learned process with measurable remediation and board oversight.

This is a baseline architecture, not a claim that twelve controls make a bank compliant. The programme must be tailored to the institution's services, threat model, jurisdiction, scale and systemic importance.

## 30. Analytical questions for practitioners

- Which customer or market services would cause intolerable harm if disrupted?
- Can the bank identify every technology, data, facility, person and supplier dependency behind each critical service?
- Which identity, DNS, telecom, cloud, payment or software provider is a common point of failure?
- Can the bank detect compromise of privileged identity and payment-release workflows?
- Are transaction integrity and reconciliation preserved after failover or cyber recovery?
- Can recovery proceed if production identity, management tooling and backups are simultaneously compromised?
- Are third-party exit plans operationally executable, tested and funded?
- Does the board receive service-impact and recovery evidence rather than a dashboard of tool counts?
- Are AI agents and automated controls constrained by explicit permissions and human approval?
- Can the institution evidence compliance with the correct legal entity, regulator, jurisdiction and effective date?

## Editorial and legal note

This guide is a curated educational map. It is not a legal register, certification checklist, penetration-testing permission or guarantee that a listed project is maintained or suitable for production. Regulatory applicability changes by jurisdiction and entity. Verify primary legislation, supervisory guidance, standards editions, repository maintenance, software licences and vendor terms before operational adoption. Security testing must be explicitly authorised and safely scoped.
