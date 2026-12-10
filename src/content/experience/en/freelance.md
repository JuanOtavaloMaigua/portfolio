---
company: "Freelance"
role: "Full Stack Engineer"
location: "Ecuador, remote"
summary: "Business systems for SMBs, from architecture to infrastructure."
order: 1
start: 2025-01-01
story:
  title: "Makila: from container to sale, for textile businesses"
  summary: "An ERP for textile importers and manufacturers: every roll and garment with its own code or RFID tag, outsourced sewing under control and every store’s register balanced daily."
  industry: "Textiles and imports"
  stack:
    - "Django"
    - "Django REST Framework"
    - "React"
    - "TypeScript"
    - "PostgreSQL"
    - "Zebra RFID"
    - "Android (Kotlin)"
    - "Redis"
    - "Sentry"
    - "Coolify"
  image: "/og/story/makila-en.jpg"
  infra: "makila"
  link:
    label: "makila.io"
    href: "https://makila.io"
  blocks:
    - id: "context"
      eyebrow: "01 · Context"
      title: "From a container in China to a store in another province"
      visual: "makila-flow"
      body: |
        Textile importers and manufacturers in Ecuador receive containers of fabric from China, cut it, send it to outside seamstresses and sell it in stores across several cities and at fairs in Quito, Ambato, Tulcán, Otavalo and Riobamba.

        That journey used to live in notebooks and spreadsheets: nobody knew for sure how much fabric each seamstress had, what each store held or whether the day’s register balanced.
    - id: "every-unit"
      eyebrow: "02 · Traceability"
      title: "Every roll and every garment with its own code"
      visual: "makila-inventory"
      body: |
        When a container arrives, Makila prints one label per unit on Zebra printers, with a barcode or RFID. From then on every roll or garment has a history: which warehouse it is in, where it was transferred and when it was sold.

        Automated RFID labeling cut container unloading time by 50%.
    - id: "register"
      eyebrow: "03 · Sales"
      title: "Every store’s register, balanced every day"
      visual: "makila-pos"
      body: |
        Each salesperson opens the register with petty cash, records sales, collections and expenses, and closes it at the end of the day. Makila works out how much cash should be there and flags any overage or shortage, store by store.

        The owner reviews every store’s closing without being there.
    - id: "stores"
      eyebrow: "04 · Product"
      title: "Stores, fairs and permissions in one platform"
      visual: "makila-stores"
      body: |
        A location can be a warehouse, a store or a mobile fair. Each person sees only their own menus and registers: a salesperson in Tulcán cannot see the Quito register.

        Makila is now a product: the same platform serves several textile companies, each with its data kept apart, and it is offered at makila.io.
---

### Architecture

- **Backend:** Django and Django REST Framework on PostgreSQL, with APIView views and separate input and output serializers.
- **Frontend:** React with TypeScript and TanStack Query; menus built from each user’s modules and permissions.
- **Many companies on one platform:** shared schema with a `tenant_id` on every table, middleware that resolves the company and a per-module access model.
- **Labeling:** ZPL labels sent to Zebra printers, with a barcode or an RFID chip.
- **Mobile app:** Android app in Kotlin for handheld RFID readers (Chainway, Zebra and Ezscan).
- **Infrastructure:** VPS managed with Coolify, Redis as a cache, backups on Cloudflare R2 and error monitoring with Sentry.

### Decisions

- **One code per unit, not per product:** each roll or garment is its own record, so you know exactly where it is and what happened to it.
- **Product over custom project:** differences between clients are handled with configuration and modules, not with copies of the code.
- **Permissions per menu and per register:** each store runs only its own and the owner sees everything.
