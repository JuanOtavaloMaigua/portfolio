---
title: "Multi-tenant ERP platform"
context: "A custom platform around the Perseo ERP for Kentex (textiles) and Spazio (hardware)."
problem: "Perseo only offered an API with no web mode: a stock query could take 10 minutes, and it had no transfers, stock counts, import costing or CRM."
solution: "A cron-synced Perseo copy, a second database for operations, RFID stock counts, import costing, Planka, a Chatwoot CRM and AI with custom MCPs."
result: "Two companies work from one app with instant answers, backed up to Cloudflare R2 and monitored with Sentry and Grafana."
tech: ["Django", "PostgreSQL", "React", "TypeScript", "Kotlin", "Chatwoot", "MCP"]
status: "production"
order: 2
featured: true
story: "erp-perseo"
image: "/stories/cards/kentex-toma-fisica.webp"
imageAlt: "RFID stock count in the Kentex platform"
---
