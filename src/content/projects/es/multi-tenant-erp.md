---
title: "Plataforma ERP multi-tenant"
context: "Una plataforma propia alrededor del ERP Perseo para Kentex (textil) y Spazio (ferretería)."
problem: "Perseo solo ofrecía una API, sin modo web: consultar el stock podía tardar 10 minutos y no tenía traslados, toma física, costos de importación ni CRM."
solution: "Copia de Perseo sincronizada por cron, una segunda base para operaciones, toma física con RFID, costos de importación, Planka, CRM con Chatwoot e IA con MCP propios."
result: "Dos empresas trabajan desde una sola app con respuestas al instante, respaldada en Cloudflare R2 y monitoreada con Sentry y Grafana."
tech: ["Django", "PostgreSQL", "React", "TypeScript", "Kotlin", "Chatwoot", "MCP"]
status: "production"
order: 2
featured: true
story: "erp-perseo"
image: "/stories/cards/kentex-toma-fisica.webp"
imageAlt: "Toma física con RFID en la plataforma de Kentex"
---
