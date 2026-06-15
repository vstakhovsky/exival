# Security Policy

## Supported Versions

| Version | Supported |
|---------|------------|
| 0.1.x   | ✅         |
| < 0.1.0 | ❌         |

## Reporting a Vulnerability

If you discover a security vulnerability in Exival, please report it responsibly.

### How to Report

**Do NOT open a public issue.** Instead, send an email to:

- **Security Contact**: security@exival.dev (placeholder - update with actual contact)

Please include:
- A description of the vulnerability
- Steps to reproduce the issue
- Potential impact assessment
- Any suggested mitigations (if applicable)

### What to Expect

- We will acknowledge receipt of your report within 48 hours
- We will provide a detailed response within 7 days
- We will notify you when the fix is deployed
- We will publicly disclose the vulnerability once fixed

## Security Scope

Exival is a validation engine that reviews artifacts for security and other concerns. The security of Exival itself covers:

### In Scope

- Vulnerabilities in the validation harness
- Permission bypasses in the orchestrator
- Escape from sandboxed execution environments
- Trace data exposure or leakage
- Malicious capability injection (agents, skills, hooks)
- Credential or secret leakage in execution

### Out of Scope

- Security issues in artifacts being reviewed (those are what Exival is designed to catch)
- Issues in external LLM providers or services
- User environment misconfigurations

## Security Best Practices

When running Exival:

### Credential Management

- Never hardcode credentials in code
- Use environment variables for secrets
- Rotate credentials regularly
- Use least-privilege access patterns

### Execution Environment

- Run untrusted capabilities in isolated environments
- Enforce resource limits (CPU, memory, network)
- Use sandboxed execution when available
- Monitor for anomalous behavior

### Data Handling

- Sanitize inputs before processing
- Validate outputs before use
- Encrypt sensitive trace data
- Implement proper data retention policies

### Capability Management

- Review and validate custom capabilities before activation
- Require human approval for high-risk capabilities
- Audit capability usage regularly
- Disable unused or suspicious capabilities

## Dependency Security

We regularly audit and update dependencies. To check for vulnerabilities:

```bash
npm audit
npm audit fix
```

## Security-Related Quality Gates

Exival includes security-focused quality gates:

- **security-gate**: Validates threat models, security designs, and vulnerability assessments
- **tool-permission-gate**: Ensures tools have appropriate permission declarations
- **agent-safety-gate**: Validates agent specifications for safety controls
- **human-review-gate**: Requires human review for high-risk artifacts

These gates help ensure that artifacts meet security standards before deployment.

## Disclosure Policy

We follow responsible disclosure practices:

1. Receive and acknowledge the report
2. Validate the vulnerability
3. Develop a fix
4. Test the fix thoroughly
5. Deploy the fix
6. Publish a security advisory (with appropriate credit)

## Security Advisories

Past security advisories will be published here.

(No advisories yet - this is a new project)

---

**Remember**: If you find a security vulnerability, please report it privately via email, not in a public issue.
