---
name: security-scanner
description: >
  Perform comprehensive OWASP Top 10:2025 security vulnerability analysis. Use when the user says
  "security scan", "audit for vulnerabilities", "check security", "security review", "/security-scanner",
  or when preparing to deploy to production. Analyzes frontend code for client-side vulnerabilities.
---

Perform comprehensive security analysis against OWASP Top 10:2025.

## Step 1: Detect Context

Identify:
- Framework (React + Vite)
- API patterns (REST, GraphQL)
- Authentication mechanism (if any)
- Third-party dependencies

## Step 2: Reconnaissance

Map the attack surface:
- Entry points (user inputs, URL params, form fields)
- Data flows (API calls, state management)
- Authentication/authorization patterns
- Third-party script loading

## Step 3: Systematic Analysis

**A01 - Broken Access Control**
- Client-side route protection (is server-side protection also present?)
- Sensitive data in URL params
- Authorization checks before rendering sensitive components

**A02 - Cryptographic Failures**
- Sensitive data in localStorage/sessionStorage (tokens, PII)
- Unencrypted API calls (HTTP vs HTTPS)
- API keys or secrets in source code committed to git

**A03 - Injection**
- `dangerouslySetInnerHTML` usage (XSS risk)
- Dynamic HTML construction from user input
- `eval()` or `new Function()` usage

**A05 - Security Misconfiguration**
- `.env` files with real secrets committed to git
- Development-only code exposed in production builds
- CORS configuration issues

**A06 - Vulnerable Components**
- Known vulnerable npm packages: run `npm audit`
- Outdated dependencies with known CVEs

**A07 - Authentication Failures**
- Token storage security (localStorage vs httpOnly cookies)
- Missing CSRF protection
- Session handling correctness

## Step 4: Generate Report

For each finding:
- **Severity**: Critical / High / Medium / Low / Info
- **Location**: File and line number
- **Description**: The vulnerability
- **Impact**: What an attacker could achieve
- **Remediation**: Specific fix with code example

**Risk Score**: 0-10 | **Overall**: Low / Moderate / High / Critical
