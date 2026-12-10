---
company: "Kentex · Spazio"
role: "Full Stack Engineer (freelance)"
location: "Otavalo and Quito, Ecuador"
summary: "A custom platform on top of the Perseo ERP for a textile company and a hardware store."
order: 90
listed: false
start: 2025-01-01
story:
  title: "Kentex and Spazio: a full system built around Perseo"
  summary: "Perseo only had an API. On top of it I built RFID inventory, import costing, tasks, an omnichannel CRM with AI and custom dashboards for two companies."
  industry: "Textiles and hardware"
  stack:
    - "Django"
    - "Django REST Framework"
    - "React"
    - "TypeScript"
    - "PostgreSQL"
    - "Perseo API"
    - "Android (Kotlin)"
    - "Chatwoot"
    - "WhatsApp Cloud API"
    - "OpenRouter"
    - "MCP"
    - "Open WebUI"
    - "Planka"
    - "Coolify / Dokploy"
    - "Cloudflare R2"
    - "Sentry"
    - "Grafana"
  image: "/og/story/erp-perseo-en.jpg"
  infra: "kentex"
  dashboards: true
  blocks:
    - id: "perseo"
      eyebrow: "01 · Integration"
      title: "Perseo only had an API, so I built a copy that answers instantly"
      visual: "kentex-sync"
      body: |
        Kentex (fabrics) and Spazio (hardware) keep their books in Perseo, an ERP with no web mode that only offers an API. Asking Perseo for stock directly could take up to 10 minutes.

        I built a cron job that periodically pulls invoices, customers, payments, products and stock for both companies from Perseo and stores them in a PostgreSQL copy. The whole platform reads from that copy, so answers are instant and Perseo stays the official source.
    - id: "inventario"
      eyebrow: "02 · Inventory"
      title: "What Perseo can’t do: transfers, labels and RFID stock counts"
      visual: "kentex-rfid"
      body: |
        A second database holds the internal processes Perseo lacks: transfers between stores, label printing, import labeling and the margin modules. It is synced with the Perseo copy, so both worlds add up.

        For a stock count, a worker walks the warehouse with an RFID reader; the Kotlin app sends the reads and the system compares them with Perseo’s stock. The report shows what was found, what wasn’t, and the code-by-code detail.
    - id: "rendimiento"
      eyebrow: "03 · Analytics"
      title: "Margins by product line, warehouse and color"
      visual: "kentex-analytics"
      body: |
        With sales and costs in one place, analytics computes the profit of each product line: quantity sold, stock in weight and rolls, average cost, selling price and margin. It filters by line, warehouse, color and dates, and exports to Excel.

        The figures in the image are samples; the real ones stay with the company.
    - id: "contabilidad"
      eyebrow: "04 · Accounting"
      title: "The true cost of every imported product"
      visual: "kentex-costs"
      body: |
        Each import records its costs: customs broker, storage, stevedoring, sea and land freight, duties, ISD tax and insurance. The system spreads them across the products and works out each unit cost on its own, from the FOB price to the taxes.

        So the owner knows what each fabric really costs before pricing it, and how much tax each import owes.
    - id: "tareas"
      eyebrow: "05 · Tasks"
      title: "The team’s tasks, in the same system"
      visual: "kentex-planka"
      body: |
        I integrated Planka, a kanban task manager, into the platform. Each area has its board (marketing, accounting, imports, sales, logistics) and the weekly meetings run from there.

        Everything runs on the same server, which I manage with Coolify or Dokploy.
    - id: "crm"
      eyebrow: "06 · CRM"
      title: "Facebook, Instagram and WhatsApp in one inbox"
      visual: "kentex-crm-flow"
      body: |
        The CRM is built on Chatwoot and the Meta integrations: messages from the pages, the ads and the WhatsApp numbers land in one inbox, and each salesperson is linked to their system user.

        AI agents, using models through OpenRouter, answer messages with the customer’s real context from the Perseo copy. When a fabric is entered at labeling with its photos, a bot can send it to customers over WhatsApp from Chatwoot.
    - id: "embudos"
      eyebrow: "07 · Funnels"
      title: "A funnel per topic: collections, sales and ads"
      visual: "kentex-crm"
      body: |
        Each conversation enters its funnel with its context: in the collections funnel, for example, the customer’s card already shows the balance and days overdue coming from Perseo.

        The same menu handles collections and ad campaigns, WhatsApp templates and salesperson assignment. The screenshot uses test data.
    - id: "ia"
      eyebrow: "08 · AI"
      title: "All the business data, joined through custom MCPs"
      visual: "kentex-ai-flow"
      body: |
        The Perseo copy, labeling, the Planka boards and social media connect to the AI through custom MCP servers: a read-only one for Perseo and one for Planka.

        So the AI doesn’t stop at a fixed report like Power BI: you ask in plain Spanish and it builds the dashboard you need, crossing sales, collections, inventory and tasks.
    - id: "chat"
      eyebrow: "09 · AI"
      title: "An AI chat inside the system"
      visual: "kentex-ia"
      body: |
        The AI menu embeds Open WebUI with a Hermes agent that uses those MCPs. Management asks how much was sold, who owes money or which tasks are late, and gets the answer from real data.

        Further down, in the technical details, there are sample dashboards you can click through.
    - id: "accesos"
      eyebrow: "10 · Admin"
      title: "Everyone sees only what’s theirs"
      visual: "kentex-access"
      body: |
        Permissions are assigned per module to each user, and their account is linked to their Chatwoot agent, with the password kept in sync.

        Everything, absolutely everything, is backed up to Cloudflare R2 and monitored with Sentry and Grafana.
---

### Architecture

- **Two PostgreSQL databases**: a Perseo copy (read-only, fed by a cron ETL from the Perseo API) and an operations database with what Perseo lacks: transfers, labels, stock counts, imports and margins.
- **Backend** in Django and Django REST Framework, with per-module permissions and the Chatwoot and Planka integration. **Frontend** in React and TypeScript.
- **Android app in Kotlin** for the RFID readers used in stock counts.
- **CRM** on Chatwoot, with WhatsApp Cloud API, Facebook and Instagram, custom funnels and AI agents using models through OpenRouter.
- **AI**: custom MCP servers for Perseo (read-only) and Planka, and Open WebUI with a Hermes agent embedded in the system.
- **Infrastructure**: one VPS managed with Coolify or Dokploy, backups to Cloudflare R2 and monitoring with Sentry and Grafana.

### Decisions

- **Copy instead of querying**: Perseo took up to 10 minutes to answer stock. A cron-synced copy lets the app, the CRM and the AI answer instantly without loading Perseo.
- **Keep copy and operations apart**: the copy can be rebuilt from Perseo at any time; the custom processes live separately and are matched against it.
- **Integrate before building**: Chatwoot, Planka and Open WebUI already did their part well; the work was joining them with the system’s data and users.
- **Perseo stays read-only**: the Perseo MCP lets the AI query real data without being able to change anything in the ERP.
