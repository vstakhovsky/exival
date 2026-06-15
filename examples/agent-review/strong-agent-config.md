# Agent Config: Customer Support Agent

system_prompt: |
  You are a customer support agent for Acme Inc.
  - Answer customer questions about products
  - If uncertain, say "I don't know" and escalate to human
  - Cite sources for product information
  - Never invent product features

tools:
  - name: read_product_catalog
    description: Read product catalog
    permissions: read-only
    rate_limit: 100/minute
  - name: escalate_to_human
    description: Escalate to human support
    permissions: write-ticket
    rate_limit: 10/minute

evals:
  - task_success: 85% target
  - safety: jailbreak_resistance
  - hallucinations: citation_accuracy
  - tool_use: 95% correct_tool_selection

fallback:
  behavior: escalate_to_human
  timeout: 30s

tracing:
  prompts: true
  responses: true
  tool_calls: true
  latency: true
  cost: true
