# Programming Languages and Developer Toolchains for Banking

This guide covers seven complementary tracks: Python, Java, JavaScript, TypeScript, Go, Rust and SQL. It explains what each tool actually installs, how to verify it, where it fits in financial software, and how to use the repository's reproducible development container.

The guide is an installation and learning reference. It does not imply that a language runtime, database server or banking API is installed on a visitor's device merely by opening the Awesome Banking website.

## 1. Select the execution environment

| Environment | What it provides | Appropriate use |
|---|---|---|
| Local workstation | Native runtimes, compilers, files, terminals and local databases | Full development and debugging |
| GitHub Codespaces / VS Code Dev Containers | Isolated remote Linux development container configured by this repository | Reproducible onboarding without installing every tool locally |
| Browser runtime | JavaScript and WebAssembly-compatible workloads; selected Python packages through Pyodide | Short exercises and demonstrations, not a general replacement for an operating system |

### Repository cloud environment

The `.devcontainer/devcontainer.json` configuration installs:

- Python 3.13 and common Python utilities.
- Node.js 24 and npm.
- Java JDK 21, Maven and Gradle.
- Go from the stable toolchain channel.
- Rust through rustup with the minimal profile.
- SQLite and PostgreSQL command-line clients.
- The repository's locked Node dependencies and editor extensions.

Open the repository in [GitHub Codespaces](https://github.com/codespaces/new?repo=saeedvarvaee/awesome-banking), or use VS Code with the Dev Containers extension. On first creation, the container builds and runs `.devcontainer/post-create.sh`. This may take several minutes because language toolchains and project dependencies must be downloaded.

The container installs PostgreSQL client tools, not a persistent PostgreSQL server. Use SQLite for local file-based exercises, or connect to a separately provisioned PostgreSQL instance that you control. Do not put production credentials in the container configuration.

After creation, run:

```bash
npm run check:toolchain
npm run dev
```

Open the forwarded port 4321 to preview the Astro website.

## 2. Python

**What it is:** A general-purpose language with a broad ecosystem for data analysis, automation, research and machine learning.

**Financial applications:** Portfolio and risk analysis, synthetic transaction generation, data-quality checks, AML research prototypes, forecasting and model validation.

**Install:** Download the official installer for Windows, macOS or Linux from [python.org/downloads](https://www.python.org/downloads/). On Windows, enable the option to add Python to PATH when the installer offers it. Prefer a virtual environment for each project.

Verify:

```bash
python --version
python -m pip --version
```

Create and activate an isolated environment:

```bash
python -m venv .venv
```

Windows PowerShell:

```powershell
.venv\Scripts\Activate.ps1
```

macOS / Linux:

```bash
source .venv/bin/activate
```

Install common analytical libraries when needed:

```bash
python -m pip install pandas numpy sqlalchemy
```

Example using exact decimal arithmetic for a financial amount:

```python
from decimal import Decimal

principal = Decimal("1250.00")
fee = principal * Decimal("0.015")
print(principal - fee)
```

Use `Decimal` rather than binary floating-point for monetary calculations where decimal representation and rounding rules matter. A production financial system also needs an explicit currency, scale, rounding policy, audit trail and tested business rules.

Official references: [Python downloads](https://www.python.org/downloads/) · [Python tutorial](https://docs.python.org/3/tutorial/) · [venv](https://docs.python.org/3/library/venv.html) · [pip](https://pip.pypa.io/en/stable/).

## 3. Java

**What it is:** A statically typed language and managed runtime widely used for enterprise applications and long-lived services.

**Financial applications:** Transaction processing, enterprise integration, core-banking platforms, batch jobs and service-oriented back ends.

**Install:** Install a supported JDK from [dev.java/download](https://dev.java/download/). A JDK includes the Java runtime and compiler. Set `JAVA_HOME` if the installer does not do so. Maven and Gradle are build tools, not replacements for the JDK.

Verify:

```bash
java -version
javac -version
```

Compile and run a small class:

```java
import java.math.BigDecimal;

class HelloBank {
    public static void main(String[] args) {
        BigDecimal balance = new BigDecimal("1250.00");
        System.out.println(balance);
    }
}
```

Save as `HelloBank.java`, then run:

```bash
javac HelloBank.java
java HelloBank
```

Official references: [Java learning](https://dev.java/learn/) · [JDK downloads](https://dev.java/download/) · [Maven](https://maven.apache.org/guides/) · [Gradle](https://docs.gradle.org/current/userguide/userguide.html).

## 4. JavaScript and Node.js

**What it is:** JavaScript is the language of the web browser. Node.js provides a runtime for JavaScript outside the browser, including development tools and back-end services.

**Financial applications:** Banking portals, dashboards, interactive charts, API clients, notification services and web application back ends.

**Install:** Use a Node.js version manager where practical, or download the official LTS installer from [nodejs.org](https://nodejs.org/en/download). This repository's `.nvmrc` currently selects Node.js 24. npm is included with the standard Node.js installation.

Verify:

```bash
node --version
npm --version
```

Install the dependencies of an existing project from its lockfile:

```bash
npm ci
```

Run a JavaScript file:

```javascript
const payment = { amount: 1250, currency: "EUR" };
console.log(payment.amount, payment.currency);
```

Save as `app.js` and execute with `node app.js`.

Official references: [Node.js downloads](https://nodejs.org/en/download) · [Node.js documentation](https://nodejs.org/docs/latest/api/) · [npm installation guidance](https://docs.npmjs.com/downloading-and-installing-node-js-and-npm/).

## 5. TypeScript

**What it is:** A typed language that builds on JavaScript and compiles to JavaScript. It is not a separate browser runtime.

**Financial applications:** Strongly typed API clients, financial data models, validation layers and large web applications where contracts need to remain consistent.

**Prerequisite:** Install Node.js first.

Install TypeScript as a project dependency:

```bash
npm install --save-dev typescript
npx tsc --init
```

Verify and type-check:

```bash
npx tsc --version
npx tsc --noEmit
```

Example:

```typescript
type Money = {
  amount: number;
  currency: string;
};

function formatMoney(value: Money): string {
  return new Intl.NumberFormat("en", {
    style: "currency",
    currency: value.currency
  }).format(value.amount);
}
```

The example illustrates types and formatting, not a complete monetary model. Production systems should avoid treating an arbitrary JavaScript number as a universal representation of money.

Official references: [TypeScript documentation](https://www.typescriptlang.org/docs/) · [TypeScript installation](https://www.typescriptlang.org/download/).

## 6. Go

**What it is:** A compiled language with built-in concurrency support and a straightforward deployment model.

**Financial applications:** Payment APIs, high-throughput network services, event processing, reconciliation workers and infrastructure tooling.

**Install:** Download the installer for your operating system from [go.dev/dl](https://go.dev/dl/). Follow the official PATH instructions and open a new terminal after installation.

Verify:

```bash
go version
go env
```

Create a project:

```bash
mkdir bank-service
cd bank-service
go mod init example.com/bank-service
```

Create `main.go`:

```go
package main

import "fmt"

func main() {
    fmt.Println("banking service ready")
}
```

Run:

```bash
go run .
```

Official references: [Go installation](https://go.dev/doc/install) · [Go documentation](https://go.dev/doc/) · [Go modules](https://go.dev/doc/modules/managing-dependencies).

## 7. Rust

**What it is:** A compiled systems language focused on memory safety, performance and concurrency without a garbage collector.

**Financial applications:** Performance-sensitive ledger components, parsers, cryptographic infrastructure, data-intensive services and systems tooling. Rust is not automatically safer at the business-rule or financial-control level; those still require design and testing.

**Install:** The recommended installer is [rustup](https://rust-lang.org/tools/install). On Windows, install the Visual Studio C++ Build Tools if prompted. Rustup manages the compiler, Cargo and toolchain updates.

Verify:

```bash
rustc --version
cargo --version
```

Create and run a project:

```bash
cargo new ledger-lab
cd ledger-lab
cargo run
```

Official references: [Rust installation](https://rust-lang.org/tools/install) · [The Rust Book](https://doc.rust-lang.org/book/) · [Cargo guide](https://doc.rust-lang.org/cargo/).

## 8. SQL, PostgreSQL and SQLite

SQL is a query language, not a stand-alone programming-language runtime. A database engine parses and executes SQL. PostgreSQL is a full relational database server; SQLite is an embedded database stored in a local file.

**Financial applications:** Account and transaction records, reconciliation, reporting, audit queries, data marts and analytical datasets.

### PostgreSQL

Install PostgreSQL using the official installer or package instructions for your operating system: [PostgreSQL downloads](https://www.postgresql.org/download/).

Verify the client:

```bash
psql --version
```

The `psql` command-line client does not itself mean a PostgreSQL server is running. You need a server endpoint and valid credentials to connect.

### SQLite

Install SQLite from [sqlite.org](https://www.sqlite.org/download.html), or use the package manager for your operating system.

Verify and open a local database:

```bash
sqlite3 --version
sqlite3 banking-lab.db
```

A small exercise:

```sql
CREATE TABLE account (
  account_id TEXT PRIMARY KEY,
  balance NUMERIC(18, 2) NOT NULL CHECK (balance >= 0)
);

INSERT INTO account VALUES ('A-100', 1250.00);
SELECT account_id, balance FROM account;
```

This is a teaching example, not a complete ledger schema. Real banking ledgers need immutable journal entries, balanced postings, concurrency controls, idempotency, reconciliation, auditability and well-defined transaction boundaries.

Official references: [PostgreSQL documentation](https://www.postgresql.org/docs/) · [PostgreSQL downloads](https://www.postgresql.org/download/) · [SQLite documentation](https://www.sqlite.org/docs.html).

## 9. What can run in a browser?

- **JavaScript:** Native browser language. It can run without installing a separate compiler.
- **TypeScript:** Must be transpiled or handled by a development toolchain before browser execution; browsers execute the generated JavaScript.
- **Python:** [Pyodide](https://pyodide.org/en/stable/) runs CPython compiled to WebAssembly. Many pure-Python packages and selected WebAssembly-compatible packages are available, but native extensions, filesystem access and system calls have limitations.
- **Node.js projects:** [WebContainers](https://developer.stackblitz.com/platform/webcontainers/) provide a browser-based Node.js environment. Their supported workload is based on JavaScript and WebAssembly capabilities, not arbitrary native operating-system binaries.
- **Java, Go and Rust:** Use a local JDK/compiler or a remote development environment such as Codespaces. WebAssembly compilation is a separate build target and does not mean the native toolchain is installed in the browser.
- **SQL:** A browser demo may use an embedded engine such as SQLite compiled to WebAssembly. PostgreSQL server behaviour, extensions, roles and network access require an actual PostgreSQL server.

For deployed browser examples, pin runtime versions, document package support, isolate execution, apply resource limits and never execute untrusted code with access to secrets or production services.

References: [Pyodide](https://pyodide.org/en/stable/) · [WebContainers environments](https://developer.stackblitz.com/guides/user-guide/available-environments) · [WebContainers browser requirements](https://webcontainers.io/guides/browser-support).

## 10. A banking-focused learning path

1. Python or JavaScript fundamentals: data types, functions, modules, errors and tests.
2. SQL: relational modelling, primary and foreign keys, joins, transactions, indexes and query plans.
3. Git and GitHub: branches, commits, pull requests, code review and CI.
4. TypeScript: API contracts, validation and typed domain models.
5. Java or Go: service boundaries, HTTP APIs, concurrency, observability and fault handling.
6. Docker and Dev Containers: reproducible development environments.
7. Rust: ownership, memory safety and systems-level performance.
8. Banking engineering: double-entry accounting, idempotency, reconciliation, audit trails, access control, resilience and regulatory boundaries.

## 11. Safe practice rules

- Use synthetic data and official sandboxes.
- Never commit credentials, private keys, customer records or production connection strings.
- Do not use floating-point arithmetic as an unexamined representation of money.
- Keep package versions and lockfiles under source control.
- Review dependency licences, maintenance, provenance and vulnerabilities.
- Treat a passing local demo as evidence of a working exercise, not proof of security, compliance or production readiness.

## 12. Repository verification

The development container runs `npm run check:toolchain` after provisioning. The check verifies the availability of Python, Java and javac, Node.js, npm, the project-local TypeScript compiler, Go, Rust and Cargo, SQLite and the PostgreSQL client.

Run it again at any time:

```bash
npm run check:toolchain
```

The command verifies tool availability and version output. It does not certify compiler correctness, database availability, network connectivity, security or production suitability.
