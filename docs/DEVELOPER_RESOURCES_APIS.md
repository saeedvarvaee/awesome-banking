# Developer Resources and APIs for Banking and Financial Services

A practical map of the standards, APIs, developer portals, SDKs, sandboxes, datasets, test tools and engineering practices used to build financial products. This guide is a discovery and learning resource, not a directory of permissions to access live banking systems.

> **Access and compliance boundary:** Public documentation does not imply permission to access customer accounts, initiate payments, process card data, connect to a bank, or operate as a regulated third party. Production access may require legal authorisation, scheme membership, bank sponsorship, contracts, security certification, customer consent and jurisdiction-specific controls. Use official sandboxes and synthetic data unless you have explicit approval.

## 1. Developer resource map

| Layer | What belongs here | Typical artefacts |
|---|---|---|
| API contracts | Interface definitions and schemas | OpenAPI, AsyncAPI, GraphQL SDL, JSON Schema, Protobuf |
| Identity and authorisation | Who is calling and what they may do | OAuth 2.x, OpenID Connect, FAPI, PKCE, mTLS, DPoP |
| Banking-domain standards | Shared financial messages and processes | ISO 20022, ISO 8583, BIAN, FIX, FDX, Open Banking profiles |
| Connectivity | How services communicate | REST, webhooks, gRPC, event streaming, SFTP, host-to-host |
| Developer experience | Discover, test and integrate APIs | Portals, API catalogues, SDKs, Postman collections, CLI |
| Test infrastructure | Safe and repeatable validation | Sandboxes, simulators, contract tests, certification suites |
| Runtime platform | Build and operate services | Git, CI/CD, containers, Kubernetes, cloud, observability |
| Security and governance | Protect data and manage change | Threat models, secrets, audit logs, consent, API inventory |
| Data engineering | Transform and move financial data | CDC, ETL/ELT, Kafka, schema registry, lineage |
| Operations | Keep integrations reliable | SLOs, rate-limit policy, retries, reconciliation, incident response |

## 2. Banking API domains

### Account information and open banking
- Account discovery, account details, balances, transactions, standing orders and direct debits.
- Account Information Services (AIS), payment initiation (PIS), confirmation of funds and consent lifecycle.
- Open Banking UK Read/Write APIs, Open Data APIs, Directory and Dynamic Client Registration.
- Berlin Group NextGenPSD2 and the newer openFinance framework.
- FDX APIs for North American consumer-permissioned financial data.
- Australia Consumer Data Right (CDR) standards and data-holder ecosystem.
- Brazil Open Finance specifications and participant documentation.
- National implementations differ. Do not assume one profile or consent model is portable across jurisdictions.

### Payments and money movement
- Payment initiation, domestic credit transfers, instant payments, cross-border payments, payouts and refunds.
- Payment status, beneficiary validation, account verification, payment limits and exception handling.
- Payment orchestration, routing, retries, idempotency, clearing, settlement and reconciliation.
- Scheme and rail interfaces are not interchangeable. ISO 20022 message support does not itself confer access to a payment system.

### Cards and merchant acquiring
- Issuing, authorisation, clearing, settlement, tokenisation, 3-D Secure, disputes, chargebacks and merchant onboarding.
- Card-network developer portals and processor APIs are usually commercial, contract-bound services.
- Never store PAN, CVV or sensitive authentication data in test fixtures, logs, analytics or source control. Use official test credentials and test card numbers only in approved test environments.

### Lending and credit
- Loan application, identity verification, affordability, credit decisioning, pricing, disbursement, repayment, collections and statements.
- Credit bureau and alternative-data APIs are permissioned, jurisdiction-specific and subject to purpose limitation.
- Model outputs require governance, validation, adverse-action handling where applicable and human escalation paths.

### Corporate banking and treasury
- Cash positions, statements, liquidity, virtual accounts, payment files, host-to-host connectivity, trade finance and account reporting.
- ISO 20022 camt, pain and pacs message families; EBICS and SWIFT connectivity where applicable.
- Corporate APIs frequently include entitlements, dual control, approval workflows, bulk payment limits and non-repudiation.

### Identity, compliance and fraud
- KYC/KYB, identity proofing, sanctions screening, transaction monitoring, fraud signals, device intelligence and case management.
- A vendor API response is not a legal determination. Define matching thresholds, review queues, evidence retention and escalation.
- Biometrics, identity documents and financial data require privacy-by-design, data minimisation and lawful processing.

### Market data, investments and digital assets
- Reference data, quotes, market data, order routing, portfolio data, custody, tokenisation and blockchain node interfaces.
- FIX is widely used in securities trading workflows; exchange and vendor APIs remain subject to licences and redistribution rights.
- Public blockchain RPC endpoints are not equivalent to regulated custody, settlement finality or a permissioned institutional integration.

## 3. API standards and specifications

### Interface description and data schemas
- [OpenAPI Specification](https://spec.openapis.org/oas/latest.html): describe HTTP APIs, operations, parameters, security schemes and responses.
- [JSON Schema](https://json-schema.org/): validate JSON structure and constraints.
- [AsyncAPI](https://www.asyncapi.com/): document event-driven APIs and message channels.
- [GraphQL](https://graphql.org/): query language and runtime for APIs.
- [Protocol Buffers](https://protobuf.dev/): language-neutral structured serialisation, commonly paired with gRPC.
- [gRPC](https://grpc.io/): typed remote procedure calls and service definitions.
- [RFC Editor](https://www.rfc-editor.org/): authoritative IETF RFC publication archive.

### Identity and API security
- [OAuth 2.0](https://oauth.net/2/), [OAuth Security BCP (RFC 9700)](https://www.rfc-editor.org/rfc/rfc9700), [OAuth 2.1 work](https://oauth.net/2.1/).
- [OpenID Connect](https://openid.net/developers/how-connect-works/): identity layer on OAuth 2.0.
- [FAPI 2.0](https://openid.net/specs/fapi-security-profile-2_0.html): high-security profile for APIs handling valuable data and transactions.
- [PKCE (RFC 7636)](https://www.rfc-editor.org/rfc/rfc7636), [Mutual TLS (RFC 8705)](https://www.rfc-editor.org/rfc/rfc8705), [DPoP (RFC 9449)](https://www.rfc-editor.org/rfc/rfc9449), [PAR (RFC 9126)](https://www.rfc-editor.org/rfc/rfc9126).
- [JWT (RFC 7519)](https://www.rfc-editor.org/rfc/rfc7519), [JWS (RFC 7515)](https://www.rfc-editor.org/rfc/rfc7515), [JWK (RFC 7517)](https://www.rfc-editor.org/rfc/rfc7517), [JOSE](https://datatracker.ietf.org/wg/jose/documents/).
- [TLS 1.3 (RFC 8446)](https://www.rfc-editor.org/rfc/rfc8446), [WebAuthn](https://www.w3.org/TR/webauthn-2/), [FIDO Alliance](https://fidoalliance.org/).
- [OWASP API Security Top 10](https://owasp.org/www-project-api-security/), [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/), [NIST Cybersecurity Framework](https://www.nist.gov/cyberframework).

### Financial messaging and domain standards
- [ISO 20022](https://www.iso20022.org/): financial business models, message definitions, schemas and maintenance.
- [SWIFT Standards](https://www.swift.com/standards): financial messaging and market practice.
- [ISO 8583](https://www.iso.org/standard/31628.html): interchange messaging for card-originated transactions; implementation profiles vary.
- [FIX Trading Community](https://www.fixtrading.org/): electronic trading communication standards.
- [BIAN](https://bian.org/): banking service landscape, semantic APIs and reference architecture.
- [EMVCo](https://www.emvco.com/): EMV specifications, payment tokenisation and 3-D Secure.
- [PCI Security Standards Council](https://www.pcisecuritystandards.org/): payment-card security standards.
- [Financial Data Exchange](https://financialdataexchange.org/): FDX API and common financial-data standards.
- [UK Open Banking Standards](https://standards.openbanking.org.uk/) and [Berlin Group openFinance](https://berlin-group.org/standard/open-finance/).

## 4. Open banking and open finance developer ecosystems

| Ecosystem | Official technical entry point | Main focus |
|---|---|---|
| United Kingdom | [Open Banking Standards](https://standards.openbanking.org.uk/) | Read/Write APIs, Open Data, Directory, security profiles |
| Berlin Group | [openFinance framework](https://berlin-group.org/standard/open-finance/) | AIS/PIS, corporate and extended open-finance services |
| United States / North America | [FDX](https://financialdataexchange.org/) | Consumer-permissioned financial data |
| European Union | [European Commission - PSD2](https://finance.ec.europa.eu/consumer-finance-and-payments/payment-services/payment-services_en) | Legal framework; implementation and national competent authorities matter |
| Australia | [Consumer Data Right](https://www.cdr.gov.au/) | Accredited data sharing and sector standards |
| Brazil | [Open Finance Brasil](https://openfinancebrasil.org.br/) | Open finance technical specifications and ecosystem |
| Singapore | [API Exchange (APIX)](https://apixplatform.com/) | Fintech collaboration and API ecosystem discovery |
| Global reference | [BIS - Open Finance](https://www.bis.org/about/fsi/overviewfsipapers.htm) | Policy and supervisory research, not a live API directory |

A standard is not a universal endpoint directory. For an implementation, find the regulator or scheme rules, the participant directory, the bank's own developer portal, its current API version and the applicable security profile.

## 5. Payment, banking and financial-data API providers

These are discovery starting points. Availability, pricing, geography, supported banks, licensing, onboarding and production eligibility must be checked directly with each provider.

### Payment acceptance, acquiring and orchestration
- [Stripe API Docs](https://docs.stripe.com/api), [Stripe Developers](https://docs.stripe.com/).
- [Adyen Developers](https://developer.adyen.com/) and [API Explorer](https://docs.adyen.com/api-explorer).
- [PayPal Developer](https://developer.paypal.com/).
- [Checkout.com Docs](https://www.checkout.com/docs).
- [Worldpay Developer](https://developer.worldpay.com/).
- [Mollie Developers](https://docs.mollie.com/).
- [Square Developer](https://developer.squareup.com/).
- [Braintree Developer](https://developer.paypal.com/braintree/docs).
- [ACI Worldwide](https://www.aciworldwide.com/).
- [Hyperswitch](https://github.com/juspay/hyperswitch) (open-source payment orchestration).

### Bank connectivity, account data and payment initiation
- [Plaid Docs](https://plaid.com/docs/).
- [TrueLayer Docs](https://docs.truelayer.com/).
- [Tink](https://docs.tink.com/).
- [Yapily](https://docs.yapily.com/).
- [Salt Edge](https://docs.saltedge.com/).
- [GoCardless Bank Account Data](https://docs.gocardless.com/docs/bank-account-data).
- [MX](https://docs.mx.com/).
- [Finicity](https://developer.mastercard.com/product/finicity-open-banking/).
- [Envestnet | Yodlee](https://developer.yodlee.com/).
- [Teller](https://teller.io/docs).
- [Akoya](https://docs.akoya.com/).
- [Nordigen / GoCardless](https://docs.gocardless.com/docs/bank-account-data).

### Card networks, issuing and 3-D Secure
- [Visa Developer](https://developer.visa.com/).
- [Mastercard Developers](https://developer.mastercard.com/).
- [American Express Developer](https://developer.americanexpress.com/).
- [Discover Global Network](https://www.discoverglobalnetwork.com/).
- [EMVCo](https://www.emvco.com/).
- [Marqeta Docs](https://www.marqeta.com/docs).
- [Lithic Docs](https://docs.lithic.com/).
- [Galileo](https://www.galileo-ft.com/).
- [Thredd](https://www.thredd.com/).

### Cross-border, FX and treasury
- [Wise Platform](https://docs.wise.com/).
- [Currencycloud](https://developer.currencycloud.com/).
- [Convera](https://developers.convera.com/).
- [Kyriba](https://www.kyriba.com/).
- [SWIFT Developer Portal](https://developer.swift.com/).
- [OpenFIGI API](https://www.openfigi.com/api).
- [Exchange Rates API - ECB data](https://data.ecb.europa.eu/).
- [Frankfurter](https://www.frankfurter.app/): community service built on ECB reference rates; not an executable FX quote or payment rail.

### Market data, securities and crypto infrastructure
- [Nasdaq Data Link](https://data.nasdaq.com/).
- [Alpha Vantage](https://www.alphavantage.co/documentation/).
- [Polygon.io](https://polygon.io/docs).
- [Twelve Data](https://twelvedata.com/docs).
- [Finnhub](https://finnhub.io/docs/api).
- [Financial Modeling Prep](https://site.financialmodelingprep.com/developer/docs).
- [Interactive Brokers API](https://www.interactivebrokers.com/campus/ibkr-api-page/).
- [Alpaca API](https://docs.alpaca.markets/).
- [Coinbase Developer Platform](https://docs.cdp.coinbase.com/).
- [Kraken API](https://docs.kraken.com/api/).
- [Ethereum JSON-RPC](https://ethereum.org/en/developers/apis/json-rpc/).
- [Chainlink Documentation](https://docs.chain.link/).

## 6. API design, documentation and testing tools

### API clients and collaboration
- [Postman](https://www.postman.com/), [Insomnia](https://insomnia.rest/), [Bruno](https://www.usebruno.com/), [Hoppscotch](https://hoppscotch.io/), [HTTPie](https://httpie.io/).
- [Swagger Editor](https://editor.swagger.io/), [Swagger UI](https://swagger.io/tools/swagger-ui/), [Redocly](https://redocly.com/), [Stoplight](https://stoplight.io/).
- [Scalar](https://scalar.com/), [Speakeasy](https://www.speakeasy.com/), [Fern](https://buildwithfern.com/).

### Mocking, contract testing and quality
- [Prism](https://stoplight.io/open-source/prism), [WireMock](https://wiremock.org/), [Mockoon](https://mockoon.com/).
- [Pact](https://pact.io/), [Schemathesis](https://schemathesis.readthedocs.io/), [Dredd](https://dredd.org/).
- [Karate](https://karatelabs.io/), [Newman](https://www.npmjs.com/package/newman), [k6](https://k6.io/), [Apache JMeter](https://jmeter.apache.org/).
- [OWASP ZAP](https://www.zaproxy.org/), [Burp Suite](https://portswigger.net/burp), [Nuclei](https://github.com/projectdiscovery/nuclei). Use security testing only on systems you own or are authorised to assess.

### SDK generation and developer portals
- [OpenAPI Generator](https://openapi-generator.tech/), [Swagger Codegen](https://swagger.io/tools/swagger-codegen/), [Kiota](https://learn.microsoft.com/en-us/openapi/kiota/).
- [Backstage](https://backstage.io/), [Port](https://www.port.io/), [ReadMe](https://readme.com/), [Mintlify](https://mintlify.com/).
- [GitHub Actions](https://docs.github.com/actions), [GitLab CI](https://docs.gitlab.com/ee/ci/), [Dagger](https://dagger.io/).

## 7. Languages, frameworks and SDK ecosystems

- Python: [Python](https://docs.python.org/3/), [FastAPI](https://fastapi.tiangolo.com/), [Django REST Framework](https://www.django-rest-framework.org/), [Pydantic](https://docs.pydantic.dev/).
- Java: [Java](https://dev.java/), [Spring Boot](https://docs.spring.io/spring-boot/), [Quarkus](https://quarkus.io/), [Micronaut](https://micronaut.io/).
- JavaScript / TypeScript: [Node.js](https://nodejs.org/docs/latest/api/), [NestJS](https://docs.nestjs.com/), [Express](https://expressjs.com/), [Hono](https://hono.dev/).
- .NET: [Microsoft .NET](https://learn.microsoft.com/dotnet/), [ASP.NET Core](https://learn.microsoft.com/aspnet/core/).
- Go: [Go](https://go.dev/doc/), [Gin](https://gin-gonic.com/), [Echo](https://echo.labstack.com/).
- Rust: [Rust](https://doc.rust-lang.org/), [Axum](https://docs.rs/axum/latest/axum/).
- Mobile: [Android Developers](https://developer.android.com/), [Apple Developer](https://developer.apple.com/documentation/), [Flutter](https://docs.flutter.dev/), [React Native](https://reactnative.dev/docs/getting-started).
- Data and streaming: [Apache Kafka](https://kafka.apache.org/documentation/), [Apache Flink](https://flink.apache.org/), [Apache Pulsar](https://pulsar.apache.org/), [Debezium](https://debezium.io/documentation/), [dbt](https://docs.getdbt.com/).

## 8. Data, reference and test APIs

- [OpenSanctions](https://www.opensanctions.org/docs/api/): sanctions and politically exposed person data discovery; check licensing and local legal obligations.
- [GLEIF API](https://www.gleif.org/en/lei-data/gleif-api): Legal Entity Identifier reference data.
- [OpenFIGI](https://www.openfigi.com/api): financial instrument identifier mapping.
- [Companies House API](https://developer.company-information.service.gov.uk/): UK company registry data.
- [SEC EDGAR APIs](https://www.sec.gov/edgar/sec-api-documentation): US issuer filings and submissions.
- [ECB Data Portal](https://data.ecb.europa.eu/), [World Bank Indicators API](https://datahelpdesk.worldbank.org/knowledgebase/articles/889392), [IMF Data](https://www.imf.org/en/Data).
- [BIS Data Portal](https://data.bis.org/), [Federal Reserve Data](https://www.federalreserve.gov/data.htm).
- [FRED API](https://fred.stlouisfed.org/docs/api/fred/), [Eurostat API](https://ec.europa.eu/eurostat/web/user-guides/data-browser/api-data-access).
- [Nager.Date](https://date.nager.at/Api): public holidays for date and settlement-calendar prototypes. Always confirm official bank and market calendars.

## 9. Open-source financial APIs and infrastructure

- [Open Bank Project](https://www.openbankproject.com/) and [API documentation](https://apiexplorer.openbankproject.com/): open banking API platform and ecosystem.
- [Apache Fineract](https://github.com/apache/fineract): core banking and financial inclusion platform.
- [Mifos](https://mifos.org/): open-source digital financial services ecosystem.
- [Moov](https://github.com/moov-io): payment infrastructure libraries and services.
- [Formance Ledger](https://github.com/formancehq/ledger): programmable ledger.
- [Midaz](https://github.com/lerianstudio/midaz): open-source ledger platform.
- [TigerBeetle](https://github.com/tigerbeetle/tigerbeetle): financial transactions database.
- [Hyperswitch](https://github.com/juspay/hyperswitch): payment orchestration.
- [Kill Bill](https://github.com/killbill/killbill): subscription billing and payments platform.
- [Hummingbot](https://github.com/hummingbot/hummingbot): algorithmic trading framework; exchange access and strategy risks remain.
- [OpenBB](https://github.com/OpenBB-finance/OpenBB): investment research and data platform.

Open source does not mean audited, compliant, secure by default, supported, or production-ready. Review licences, maintainers, release cadence, dependency health, threat model, data model, audit trail and operational burden.

## 10. API architecture patterns for financial systems

### Synchronous request / response
Use REST or gRPC for bounded operations where the caller needs an immediate result. Define timeouts, retry budgets, idempotency and clear status semantics. A successful HTTP response is not necessarily proof that an external payment has settled.

### Asynchronous events and webhooks
Use webhooks or event streams for lifecycle notifications. Verify signatures, timestamps and delivery IDs; persist before acknowledging; process idempotently; tolerate duplicate, delayed and out-of-order events; provide replay and dead-letter handling.

### Payment state machine
Model payment states explicitly, for example: initiated, authorised, accepted, pending, settled, rejected, returned, reversed or cancelled. Actual states and transitions must follow the scheme/provider contract. Do not collapse accepted, processed and settled into one status.

### Ledger and reconciliation boundary
An API response is an external observation. The internal ledger should record immutable, balanced postings under controlled business rules. Reconcile provider events, bank statements, scheme reports and internal postings; investigate breaks rather than silently overwriting balances.

### API gateway and service boundaries
Separate edge authentication, routing, throttling and policy enforcement from domain services. Avoid embedding critical accounting logic solely in an API gateway or a frontend. Use bounded contexts for customer, account, payment, card, lending, compliance and ledger domains.

## 11. API security and privacy checklist

- Maintain an inventory of APIs, owners, data classifications, environments, consumers and external dependencies.
- Use OAuth/OIDC flows appropriate to client type; avoid the Resource Owner Password Credentials grant.
- Prefer FAPI profiles where required by the ecosystem and risk model. Apply PKCE, sender-constrained tokens, mTLS or DPoP as specified.
- Validate issuer, audience, signature, expiry, nonce, redirect URI and scopes. Rotate signing keys and publish JWKS safely.
- Keep secrets out of source code, browser bundles, logs, tickets and screenshots. Use a managed secrets vault and short-lived credentials.
- Enforce object-level and function-level authorisation on every sensitive resource. Never trust a client-supplied account ID or customer ID.
- Apply request size limits, schema validation, content-type validation, rate limits, abuse detection and safe error messages.
- Protect against replay, duplicate submissions, SSRF, injection, broken object-level authorisation and mass assignment.
- Sign and verify webhooks; validate timestamp tolerance; prevent replay; rotate webhook secrets.
- Encrypt data in transit and at rest. Define key ownership, HSM controls, backup and recovery.
- Minimise personal data; record purpose and consent; enforce retention and deletion; document cross-border transfers and processor roles.
- Separate sandbox, staging and production identities, keys, data and network paths.
- Log security-relevant events with correlation IDs, but never log passwords, access tokens, CVV, full PAN or unnecessary personal data.
- Run dependency scanning, SAST, DAST, software composition analysis and independent penetration testing under an authorised scope.

## 12. Reliability, versioning and operational controls

- Publish a compatibility policy and deprecation window. Use explicit API versions and machine-readable change logs.
- Define SLOs for availability, latency, correctness, freshness and successful completion, not uptime alone.
- Measure p50/p95/p99 latency, timeout rate, 4xx/5xx rate, throttling, retry amplification, webhook lag and reconciliation breaks.
- Use bounded retries with exponential backoff and jitter. Retry only safe operations or operations protected by idempotency keys.
- Use circuit breakers, bulkheads, queue limits, backpressure and graceful degradation.
- Design for partial failure: the bank, processor, identity provider, network and your own service can disagree temporarily.
- Provide request IDs, trace IDs, status endpoints and support runbooks.
- Test schema evolution, backward compatibility, clock skew, duplicate messages, delayed events and provider outages.
- Document data freshness, correction policy, pagination, sorting, filtering, retention and deletion semantics.
- Have an exit plan for providers: data export, credential revocation, key rotation, migration and customer communication.

## 13. API governance and procurement

For each API or vendor, capture:
1. Legal entity, jurisdiction, regulatory status and role in the funds/data flow.
2. Product owner, technical owner, support route and escalation SLA.
3. API specification, version, changelog, SDK licence and supported language versions.
4. Authentication, authorisation, certificate requirements and key lifecycle.
5. Data fields, provenance, accuracy, freshness, retention, residency and subprocessors.
6. Availability history, status page, rate limits, quotas, latency and incident communications.
7. Sandbox fidelity, test credentials, simulator coverage and certification requirements.
8. Pricing units, minimum commitments, FX costs, dispute fees, overage and termination terms.
9. Security assurance, audit reports, penetration testing, vulnerability disclosure and incident notification.
10. Portability, export formats, reconciliation, exit assistance and deletion certification.

A vendor's marketing page is not an API specification. A successful sandbox call is not a production approval. A technical standard is not a licence.

## 14. Iran-specific research and integration boundary

Start with official and current primary sources:
- [Central Bank of Iran](https://www.cbi.ir/): official notices, payment and monetary infrastructure context.
- [Shaparak](https://www.shaparak.ir/): payment-card network and PSP ecosystem information.
- [Iran Payment Systems](https://www.cbi.ir/): verify current official documentation and announcements for Shetab, Satna, Paya and related rails through the CBI.
- [Iranian banking and payment institutions](https://www.cbi.ir/): verify each institution's current official developer or technical documentation directly.
- [Iran Electronic Commerce Development Center](https://ecommerce.gov.ir/): e-commerce trust and related official resources.
- [Iran National Tax Administration](https://www.intamedia.ir/): tax integration and official electronic service context.

Do not infer that a domestic payment rail has a public developer API because a system exists. Obtain written documentation and permission from the responsible institution, processor or sponsor. Verify current technical, legal, data-localisation, AML/CFT, consumer-protection and cybersecurity requirements before building an integration. The links above are discovery entry points; they do not establish that a public API, sandbox or developer programme exists.

## 15. Practical developer learning path

1. HTTP and networking: methods, status codes, headers, TLS, DNS, caching, pagination and timeouts.
2. JSON, schema validation and API contracts: write an OpenAPI specification before implementation.
3. Authentication: OAuth, OIDC, scopes, PKCE, JWT validation and secret management.
4. API client: build a typed client with retries, timeouts, pagination and structured errors.
5. Mock server: simulate account, balance, transaction and payment endpoints using synthetic records.
6. Event handling: verify a signed webhook and make the handler idempotent.
7. Ledger basics: implement double-entry postings and immutable transaction references in a local database.
8. Reconciliation: compare internal postings against a synthetic provider statement and report exceptions.
9. Observability: instrument traces, metrics, structured logs and SLO dashboards.
10. Security: threat-model the service, test authorisation boundaries and run an authorised API security test.
11. Delivery: CI pipeline, dependency scanning, container build, infrastructure as code and deployment rollback.
12. Governance: publish documentation, changelog, deprecation policy, data map and operational runbook.

### Suggested portfolio projects
- OpenAPI-first account information mock API with consent scopes and synthetic account data.
- Payment initiation simulator with explicit state machine, idempotency keys and duplicate-request tests.
- ISO 20022 message explorer for selected message families using official schemas and sample messages.
- Webhook inbox with signature verification, replay defence, retry queue and event audit trail.
- Double-entry ledger with invariant tests, immutable postings and reconciliation report.
- Open Banking consent lifecycle simulator with expiry, revocation and least-privilege scopes.
- API observability dashboard measuring latency percentiles, errors, availability and webhook lag.
- Vendor API comparison matrix with documentation quality, sandbox coverage, supported markets and commercial constraints.

## 16. Core API metrics and definitions

- Availability = successful eligible requests / total eligible requests, with exclusions explicitly documented.
- p95 latency = response-time threshold met by 95% of valid measured requests.
- Error rate = failed requests / total requests, segmented by caller, endpoint and failure class.
- Retry amplification = total attempts / unique logical operations.
- Idempotency collision rate = duplicate key submissions with conflicting payloads / idempotency-key submissions.
- Webhook delivery lag = event received time minus provider event time.
- Reconciliation break rate = unmatched or inconsistent records / records expected to reconcile.
- API adoption = active authorised consumers or applications over a defined period, not merely issued API keys.
- Consent conversion = completed valid consents / consent journeys initiated, with abandonment reasons segmented.
- Data freshness = current time minus source observation/update time, with source timestamps and clock assumptions.

## 17. Recommended reference libraries

- [OpenAPI Initiative](https://www.openapis.org/)
- [OpenID Foundation](https://openid.net/)
- [IETF RFCs](https://www.rfc-editor.org/)
- [OWASP](https://owasp.org/)
- [NIST](https://www.nist.gov/)
- [W3C](https://www.w3.org/)
- [ISO 20022](https://www.iso20022.org/)
- [SWIFT](https://www.swift.com/standards)
- [BIAN](https://bian.org/)
- [EMVCo](https://www.emvco.com/)
- [PCI SSC](https://www.pcisecuritystandards.org/)
- [BIS Financial Stability Institute](https://www.bis.org/about/fsi/overview)
- [European Banking Authority](https://www.eba.europa.eu/)
- [European Data Protection Board](https://www.edpb.europa.eu/)

## 18. Editorial maintenance rules

- Prefer official standards bodies, regulators, provider documentation and maintained repositories.
- Mark commercial products as commercial; do not imply free access, universal availability or endorsement.
- Check current API versions, SDK lifecycle, geographic coverage and terms before recommending implementation.
- Distinguish specification, implementation guide, product documentation, sandbox and production endpoint.
- Record last verification date when a URL or product status is actually checked.
- Do not publish API keys, private endpoints, customer data, test credentials or undocumented integration details.
- Keep archived versions discoverable but clearly labelled; do not silently replace historical specifications.
