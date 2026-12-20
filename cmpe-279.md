# Project Information Specification — Reflected XSS Web Crawler

> **Inspection Note:** Generated through pure static read-only analysis of the local directory (`/Users/johnbunag/Documents/projects/cmpe-279-software-security-technologies/projects/Project 4/crawler`) merged with confirmed user answers. No shell commands, builds, linters, or tests were executed during specification generation.

---

## 1. Project Identity & Context

- **Canonical project name:** Reflected XSS Web Crawler
- **Identifier / slug:** `reflected-xss-web-crawler`
- **One-line summary:** A ZAP-inspired Python command-line crawler built with `requests` and BeautifulSoup that traverses same-domain links, submits discovered HTML forms, and flags unencoded cross-site scripting reflections.
- **Problem statement:** Automates same-domain discovery and baseline cross-site scripting (XSS) form probing—including behind authenticated sessions—without requiring a full browser or heavyweight proxy suite like OWASP ZAP.
- **Project type / archetype:** CLI tool / security scanner (Engineering Build)
- **Domain & audience:** Cybersecurity / web application security; intended for security coursework, students, and developers testing authorized targets such as local labs.
- **Status:** `completed`
- **Start and end dates:** December 2026 (completed in December 2026; exact start month/day not separately tracked).
- **Context metadata:**
  - **Setting:** Academic coursework
  - **Institution / organization:** `Unverified` — not explicitly provided during Q&A (note: `https://www.sjsu.edu` was confirmed as a test target, not explicitly confirmed as the institution name).
  - **Course code, title, and academic term:** `CMPE-279: Software Security Technologies` (`Fall 2027`).
- **Attribution role label:** Builder / Developer (`**Builders:**` / `Built by:`)
- **Collaborators:** John Ian Buñag (solo project; profile URL: none provided)
  - **Individual roles / contributions:** Not applicable (solo project).

---

## 2. Scope, Capabilities & Architecture

- **Implemented features & workflows:**
  - **Seed-driven same-domain BFS crawling (`crawl`, `parse_input_file`):** Reads `max_pages` (non-negative integer on line 1) and one or more HTTP/HTTPS seed URLs from an input file, normalizes fragments (`urldefrag`), restricts traversal and redirects to seed `netloc` domains, and skips non-HTML or non-`200` responses.
  - **Denylist & sensitive-URL gating (`is_denylisted`, `_classify_forms`, `_should_probe_sensitive_url`):** Skips denylisted path tokens (`logout`, `signout`, `setup`) by default and marks authenticated form actions matching `security`, `logout`, `signout`, `setup` or containing `type="password"` inputs as sensitive, prompting interactively (`y`, `n`, `a`, `s`) before probing.
  - **Interactive browser-guided authentication (`_fetch_with_auth`, `_auth_trigger_reason`, `_prompt_and_load_cookies`, `load_cookie_header`):** Detects authentication requirements on HTTP `401`/`403`, redirects to URLs containing `login`/`signin`, or pre-auth HTML password forms; guides the user through extracting a `Cookie` header from Chrome, Firefox, or another browser; parses and loads cookies scoped to the target host; and retries the request.
  - **Automated HTML form extraction & submission (`inspect_and_submit_forms`, `extract_form_payload`, `submit_form`):** Extracts `GET`/`POST` forms, injects a unique per-form probe token (`uuid.uuid4().hex[:8]`) into `<textarea>` and text-like `<input>` fields (`""`, `text`, `search`, `email`, `url`), preserves hidden fields and selected `<select>`/`checkbox`/`radio` values, skips disabled controls and destructive submit buttons (`clear`, `reset`), and sends requests with a `Referer` header and a 10-second timeout.
  - **DOM-parsed unencoded reflection detection (`has_unencoded_reflection`, `_is_inside_inert_context`):** Uses BeautifulSoup (`html.parser`) to check whether the response DOM contains an injected `<xss-{token}>` element or `data-xss-{token}` attribute outside HTML comments and inert tags (`textarea`, `title`, `style`, `noscript`, `iframe`, `xmp`, `noembed`, `noframes`). Detects both reflected XSS and stored XSS when the submitted payload is rendered unencoded in the immediate submission response.
  - **Structured output logging (`_write_forms_entry`):** Writes visited pages and their outgoing links in adjacency-list format to `crawled.txt`, and writes `=`-separated form evaluation blocks containing the page URL, verdict line (`"The above URL has reflected XSS vulnerability"` or `"The above URL has no reflected XSS vulnerability"`), form metadata, and full echoed response HTML to `forms.txt`.
  - **Configurable logging (`configure_logging`):** Reads `LOG_LEVEL` environment variable (`DEBUG`, `INFO`, `WARNING`, `ERROR`; defaults to `INFO`).
- **Planned, deferred, or reverted scope:**
  - **Playwright login automation (planned / unbuilt):** Playwright was planned to automate interactive login/session prompts instead of manual browser `Cookie` header copying, and is not implemented in `crawler.py` or listed in `requirements.txt`.
- **Domain boundaries & constraints:**
  - Same-domain scope (`allowed_domains` derived from seed URLs) and `http`/`https` schemes only.
  - Hard request timeout of 10 seconds (`REQUEST_TIMEOUT_SECONDS = 10`) and static HTML parsing only (no JavaScript execution engine).
  - Because `has_unencoded_reflection` inspects only the immediate HTTP response to form submission, DOM-based XSS executed client-side (e.g., `xss_d/`) and blind/delayed stored XSS rendered only on a separate page or later request are outside detection coverage.
  - Recorded `crawled.txt` and `forms.txt` artifacts in the repository are from a local DVWA run (`http://localhost:4280`, `max_pages=50`). User also reported testing against `https://www.sjsu.edu`, though no artifacts from that run are committed in this directory.
  - Output verdict string always says `"The above URL has reflected XSS vulnerability"` even when triggered by an immediate unencoded stored guestbook echo (`xss_s/`).
- **External interfaces:**
  - **CLI syntax:** `python crawler.py <input_file>` (exits `0` on completion, `1` on argument/I/O/value error, `130` on `KeyboardInterrupt`).
  - **Environment variable:** `LOG_LEVEL` (`DEBUG`, `INFO`, `WARNING`, `ERROR`; default `INFO`).
  - **Input file format (`seeds.txt`):** Line 1 = integer `max_pages` (≥ 0); subsequent non-empty lines = HTTP/HTTPS seed URLs.
  - **Output files:** `crawled.txt` and `forms.txt` written in the current working directory and overwritten on each run.
  - **Interactive stdin prompts:** Browser choice (`1`/`chrome`, `2`/`firefox`, `3`/`other`, blank to skip), pasted `Cookie` header string, and per-URL sensitive-endpoint confirmation (`y`/`n`/`a`/`s`).
  - **API / Web UI:** Not applicable (CLI-only tool).
- **Architectural components:**
  - Single-module script (`crawler.py`, 918 lines) organized into:
    - Entry point & logging (`main`, `configure_logging`).
    - Crawl orchestration (`crawl`, `parse_input_file`, `extract_valid_links`).
    - Session & interactive auth (`create_session`, `should_prompt_auth`, `load_cookie_header`, `_fetch_with_auth`, `_auth_trigger_reason`, `_prompt_and_load_cookies`, `_prompt_browser_choice`, `_effective_cookie_domain`, `_clear_host_cookies`).
    - Form discovery, probing & reflection analysis (`inspect_and_submit_forms`, `get_eligible_forms`, `_classify_forms`, `build_probe`, `extract_form_payload`, `submit_form`, `has_unencoded_reflection`, `_is_inside_inert_context`, `_is_destructive_submit`, `_select_option_value`).
    - Reporting (`_write_forms_entry`).
- **Key design decisions & tradeoffs:**
  - **Unique token-based DOM probe (`build_probe` + BeautifulSoup `html.parser`):** Tests both attribute-breaking (`"` and `'`) and tag-breaking (`></script></textarea><xss-{token}>`) contexts while avoiding false positives from HTML-escaped text or inert containers—at the cost of not executing JavaScript.
  - **Manual cookie pasting instead of headless browser:** Keeps dependencies minimal (`requests` + `beautifulsoup4`) while supporting authenticated sessions; Playwright automation remained planned.
  - **Destructive-button & denylist safety guards:** Prevents accidental logouts, resets, or guestbook clears during automated form submission (`btnClear` / `Clear Guestbook`, `logout`, `signout`, `setup`).
  - **Pinned `urllib3==1.26.20`:** Intentionally pinned to v1 to avoid `NotOpenSSLWarning` on macOS Python 3.9 LibreSSL 2.8.3 (documented in `requirements.txt`).
  - **`.local` cookie-domain normalization (`_effective_cookie_domain`):** Appends `.local` to dotless hostnames (such as `localhost`) when setting session cookies in `requests`.
- **Related references:**
  - **OWASP ZAP:** Conceptual inspiration for the crawler/scanner design (no runtime dependency on ZAP).
  - **Damn Vulnerable Web Application (DVWA):** Local test target (`http://localhost:4280`) used in `seeds.txt`, interactive cookie-prompt examples, and recorded artifacts.

---

## 3. Technical Stack & Infrastructure

- **Programming languages:** Python (`3.9+` documented in `README.md`; exact interpreter patch version `Unverified`).
- **Frameworks, libraries & packages** (pinned in `requirements.txt`):
  - `requests==2.32.5` — HTTP client and cookie-backed session management.
  - `beautifulsoup4==4.15.0` — HTML parsing (`html.parser`), link/form extraction, and DOM-level XSS reflection detection.
  - `urllib3==1.26.20` — HTTP transport dependency pinned to v1 for macOS Python 3.9 LibreSSL compatibility.
  - Python standard library modules: `collections.deque`, `dataclasses`, `logging`, `os`, `sys`, `urllib.parse`, `uuid`.
- **Data stores, caching & messaging:** Not applicable (stateless CLI; writes plain-text `crawled.txt` and `forms.txt`).
- **Runtime & platform services:** Local Python virtual environment (`.venv`); no containers, reverse proxies, DNS/TLS services, or identity providers configured.
- **Cloud, IaC & automation:** Not applicable (no cloud deployment, IaC modules, or CI/CD workflows present).
- **Development, build & debugging tooling:** `venv`, `pip`, and built-in `logging` controlled by `LOG_LEVEL`.
- **New or uncommon technology details:** Not applicable (all dependencies are standard Python packages).

---

## 4. Data, Methodology & Results *(recorded evaluation artifacts)*

- **Data sources & exact attribution:**
  - **Seed configuration:** `seeds.txt` — primary input specifying `max_pages = 50` and 6 local DVWA endpoints (`xss_d/`, `xss_r/`, `xss_s/`, `exec/`, `sqli/`, `sqli_blind/`) at `http://localhost:4280`.
  - **Recorded target outputs:** `crawled.txt` and `forms.txt` captured from a run against local DVWA (`http://localhost:4280`).
  - **Additional user-reported test target:** `https://www.sjsu.edu` (confirmed by user; no output logs stored in this directory).
- **Dataset scope & schema:**
  - `crawled.txt`: Adjacency-list text format—each visited URL on its own line, followed by a space-separated line of discovered same-domain outgoing links (35 visited page entries recorded).
  - `forms.txt`: `=`-delimited (80 chars) blocks containing the tested URL, verdict line, `--- Form i/n (METHOD action) ---` headers, and full response HTML (16 URL verdicts recorded).
- **Processing & feature lineage:** Not applicable (not an ML/statistical dataset pipeline; filtering rules are documented in Section 2).
- **Experimental or evaluation design:** Automated form submission using unique 8-character hex tokens (`uuid.uuid4().hex[:8]`) embedded in `p" data-xss-{token}=1 ' data-xss-{token}=1></script></textarea><xss-{token}>`, followed by BeautifulSoup DOM lookup outside inert tags/comments.
- **Quantitative results** (verified directly from committed `crawled.txt` and `forms.txt`):
  - **Pages crawled:** 35 visited page entries recorded in `crawled.txt` (under `max_pages = 50`).
  - **Form-tested URL verdicts:** 16 URLs recorded in `forms.txt`.
  - **Flagged vulnerable (3):**
    - `http://localhost:4280/vulnerabilities/xss_r/` (reflected XSS)
    - `http://localhost:4280/vulnerabilities/xss_s/` (stored XSS guestbook entry echoed unencoded immediately in the `POST` response, e.g., `<xss-554866da>` inside `<div id="guestbook_comments">`)
    - `http://localhost:4280/vulnerabilities/csp/` (CSP bypass endpoint)
  - **No reflection flagged (13):** Includes `xss_d/` (DOM-based XSS, unflagged because `document.write` runs client-side rather than in the static HTTP response) and 12 other evaluated endpoints.
- **Qualitative takeaways & limitations:**
  - Using BeautifulSoup DOM parsing avoids false positives from HTML-escaped output and catches unencoded injection in both reflected (`xss_r/`) and immediate-echo stored (`xss_s/`) responses.
  - Does not detect DOM-only XSS requiring JavaScript execution (`xss_d/`), blind/second-order stored XSS rendered on a different URL or subsequent load, or pages gated by interactive login without manually pasted session cookies.

---

## 5. Quality, Testing & Security

- **Automated tests:** None present in the repository (0 test files / suites / cases; statically verified because command execution is disabled).
- **Static & dynamic analysis:** None configured (no linter, formatter, type-checker, or SAST config files present in this directory).
- **Security & integrity mechanisms:**
  - **Scope enforcement:** Enforces `http`/`https` schemes and seed-derived `allowed_domains` on initial crawl, redirects, and form submission results.
  - **Safety guards:** Denylists `logout`, `signout`, and `setup`; prompts before probing sensitive/password forms post-auth; skips destructive submit buttons (`clear`, `reset`).
  - **Session cookie handling:** Cookies are pasted at runtime via `stdin` (never hardcoded or logged in full—only cookie count and domain are logged).
  - **Known caveat:** Output files (`forms.txt`) persist raw HTTP response HTML from target pages, which may include session-adjacent metadata or target payloads; no secrets were observed in `crawler.py` or `README.md`.

---

## 6. Structure, Setup & Operations

- **Component / directory layout:**
  - `crawler.py` — Primary CLI entry point and full crawler/scanner implementation.
  - `requirements.txt` — Pinned Python package dependencies.
  - `seeds.txt` — Sample crawl configuration (`max_pages` + 6 local DVWA seed URLs).
  - `README.md` — Setup, usage, debug logging, and `forms.txt` verdict reference.
  - `crawled.txt` — Recorded adjacency-list crawl output from the DVWA run.
  - `forms.txt` — Recorded form-probe verdicts and echoed HTML from the DVWA run.
  - `.venv/` — Local Python virtual environment (excluded from inspection).
- **Prerequisites:**
  - Python `3.9` or higher
  - `pip` and `venv`
  - Network access to an authorized target (e.g., local DVWA at `http://localhost:4280`)
- **Setup, build, run & test commands** *(extracted statically from `README.md`; not executed)*:
  ```bash
  cd crawler
  python3 -m venv .venv
  source .venv/bin/activate
  pip install -r requirements.txt

  # Run crawler
  python crawler.py seeds.txt

  # Run with debug logging for skipped URLs and forms
  LOG_LEVEL=DEBUG python crawler.py seeds.txt
  ```
- **Supporting documents inventory:**
  - `README.md` — Installation, usage, logging, and verdict-interpretation guide.
  - `project-info.md` — This specification document.
- **License:** `Unverified` — no `LICENSE` file present (skipped during Q&A).

---

## 7. Links & Visual Assets

- **External links inventory:**
  - No project-owned external links (source repository, live demo, technical paper, demo video, or author profile URL) were provided.
  - Third-party URLs referenced in repository files/artifacts:
    - `http://localhost:4280/vulnerabilities/...` — Local DVWA test target endpoints in `seeds.txt`, `crawled.txt`, and `forms.txt`.
    - `https://www.sjsu.edu` — Additional test target reported by the user (no artifacts in repo).
- **Visual assets inventory:**
  - **Cover / preview candidates:** None present in the repository.
  - **Supporting visuals:** None present in the repository (skipped during Q&A).

## 8. Portfolio Title
Reflected XSS Web Crawler

## 9. Portfolio Description
A Python command-line security scanner built for CMPE-279: Software Security Technologies at San José State University that automates same-domain crawling and cross-site scripting form probing. Using requests and BeautifulSoup for interactive cookie-backed authentication and DOM-parsed reflection detection, it crawled 35 pages, evaluated 16 form-bearing URLs, and flagged 3 vulnerable endpoints against a local Damn Vulnerable Web Application instance.   

Built by:
John Ian Buñag   