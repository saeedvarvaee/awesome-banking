# Advanced Language Ecosystem

The Advanced Language Ecosystem is a specialist extension of the core Developer Lab. It does not replace or repeat the seven foundational tracks already documented in [Programming Languages and Toolchains](PROGRAMMING_LANGUAGES_AND_TOOLCHAINS.md).

## Scope

The catalogue is organized around distinct engineering problems rather than a popularity ranking.

| Track | Languages | Banking and finance context |
|---|---|---|
| Enterprise and mainframe systems | Kotlin, C#/.NET, Scala, COBOL | JVM services, enterprise integration, distributed processing, legacy mainframe modernization |
| Quantitative and statistical computing | R, Julia | Econometrics, time series, model research, numerical optimization and simulation |
| Smart contracts and digital assets | Solidity, Vyper, Move, Cairo | EVM contracts, resource-oriented assets, tokenization prototypes and provable computation |

The entries are specialist learning routes. Inclusion does not imply that a language is used by every bank, is approved for regulated production, or is preferable to an existing institutional stack.

## Why these languages are separate

- **Kotlin** extends the JVM ecosystem and interoperates with Java. It is not a second Java installation guide.
- **C#** is the language; **.NET** is the SDK and application platform. The .NET SDK, not only its runtime, is needed to build applications.
- **Scala** is relevant to JVM and distributed data workflows. Apache Spark is a processing engine, not a language.
- **COBOL** is included for understanding and modernizing established mainframe estates. GnuCOBOL is not equivalent to IBM Enterprise COBOL or a mainframe transaction monitor.
- **R** is a statistical computing environment. CRAN is its package repository; an IDE is not the language runtime.
- **Julia** targets numerical and scientific computing. Package and model suitability still require independent evaluation.
- **Solidity** and **Vyper** both target the EVM but have different language designs and toolchains.
- **Move** has network-specific implementations. Aptos CLI and Sui CLI are not interchangeable. Verify Aptos with `aptos --version` and compile its package with `aptos move compile`; for Sui, verify with `sui --version` and build with `sui move build`.
- **Cairo** is designed for provable computation and is the smart-contract language of Starknet. Scarb is its package/build tool.


### Toolchain examples

Scala CLI can be installed from its official installer page. On macOS or Linux, the upstream quick-start command is `curl -sSLf https://scala-cli.virtuslab.org/get | sh`; on Windows, the official guide documents WinGet. Verify with `scala-cli version`, then run a file with `scala-cli run BankingLab.scala`.

For Cairo, install Scarb using the official [Scarb download and installation guide](https://docs.swmansion.com/scarb/download). The guide documents asdf, a supported installation script for macOS/Linux, and manual Windows installation. Verify with `scarb --version`, create a package with `scarb new banking_lab`, then build with `scarb build`.

## Safety and execution boundaries

All sample values are synthetic. Do not place customer data, payment credentials, production endpoints, seed phrases or private keys in examples, browser sandboxes, public repositories or test logs.

Smart-contract examples are educational snippets, not audited contracts. They do not implement custody, legal title, identity controls, AML/KYC, sanctions screening, governance, incident response or regulatory compliance. Do not deploy them with real assets.

A command shown on the page verifies or starts a local development toolchain. It does not install software merely by opening the static website, provision a production network, or connect to a bank.

## Official documentation and installation references

The page links to first-party or project-maintained documentation:

- Kotlin: [language documentation](https://kotlinlang.org/docs/home.html) and [command-line compiler](https://kotlinlang.org/docs/command-line.html).
- C#/.NET: [C# documentation](https://learn.microsoft.com/dotnet/csharp/) and [.NET downloads](https://dotnet.microsoft.com/download).
- Scala: [Scala documentation](https://docs.scala-lang.org/) and [Scala CLI installation](https://scala-cli.virtuslab.org/install/).
- COBOL: [GnuCOBOL project](https://gnucobol.sourceforge.io/).
- R: [R Project documentation](https://www.r-project.org/other-docs.html) and [CRAN](https://cran.r-project.org/).
- Julia: [Julia documentation](https://docs.julialang.org/) and [official downloads](https://julialang.org/downloads/).
- Solidity: [Solidity documentation](https://docs.solidity.org/) and [Foundry installation](https://book.getfoundry.sh/getting-started/installation).
- Vyper: [stable documentation](https://docs.vyperlang.org/en/stable/) and [installation](https://docs.vyperlang.org/en/stable/installing-vyper.html).
- Move: [Aptos smart-contract documentation](https://aptos.dev/build/smart-contracts), [Aptos CLI](https://aptos.dev/build/cli), and [Sui installation](https://docs.sui.io/getting-started/onboarding/sui-install).
- Cairo: [The Cairo Book](https://book.cairo-lang.org/) and [Starknet quickstart](https://docs.swmansion.com/scarb/download).

Official documentation and installation instructions can change. Check the upstream project for supported operating systems, compiler versions, release status and security advisories before installing.

## Static-site implementation

The localized page is generated at:

- Integrated section on `/[locale]/developer-lab/` (legacy URL redirects to Developer Lab)

The source of truth is `src/data/advanced-language-ecosystem.ts`. The Astro component is embedded directly in Developer Lab and renders the same typed catalogue for all seven supported locales. The old standalone route is retained only as a noindex compatibility redirect and is excluded from navigation, sitemap and Lighthouse collection. Interface labels and category names are localized; canonical language names, commands, code samples and upstream technical descriptions remain in their original form.

The contract test checks unique track IDs, separation from the core seven tracks, category coverage, HTTPS documentation references, localized interface metadata, generated route content and sitemap inclusion.
