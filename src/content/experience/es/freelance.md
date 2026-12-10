---
company: "Freelance"
role: "Full Stack Engineer"
location: "Ecuador, remoto"
summary: "Sistemas de negocio para PyMEs, desde la arquitectura hasta la infraestructura."
order: 1
start: 2025-01-01
story:
  title: "Makila: del contenedor a la venta, para negocios textiles"
  summary: "Un ERP para importadores y fabricantes textiles: cada rollo y prenda con su código o RFID, la maquila bajo control y la caja de cada local cuadrada cada día."
  industry: "Textil e importación"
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
  image: "/og/story/makila-es.jpg"
  infra: "makila"
  link:
    label: "makila.io"
    href: "https://makila.io"
  blocks:
    - id: "contexto"
      eyebrow: "01 · Contexto"
      title: "Del contenedor de China al local en provincia"
      visual: "makila-flow"
      body: |
        Importadores y fabricantes textiles en Ecuador reciben contenedores de tela desde China, la cortan, la mandan a coser con cosedoras externas y la venden en locales de varias ciudades y en ferias de Quito, Ambato, Tulcán, Otavalo y Riobamba.

        Antes, ese recorrido se seguía en cuadernos y hojas de cálculo: nadie sabía con certeza qué tela tenía cada cosedora, qué había en cada local ni si la caja del día había cuadrado.
    - id: "cada-unidad"
      eyebrow: "02 · Trazabilidad"
      title: "Cada rollo y cada prenda con su propio código"
      visual: "makila-inventory"
      body: |
        Al llegar el contenedor, Makila imprime una etiqueta por unidad en impresoras Zebra, con código de barras o RFID. Desde ese momento cada rollo o prenda tiene su historia: en qué almacén está, a dónde se transfirió y cuándo se vendió.

        El etiquetado RFID automatizado redujo en 50% el tiempo de descarga de contenedores.
    - id: "caja"
      eyebrow: "03 · Ventas"
      title: "La caja de cada local, cuadrada cada día"
      visual: "makila-pos"
      body: |
        Cada vendedor abre su caja con la caja chica, registra ventas, cobros y gastos, y la cierra al final de la jornada. Makila calcula cuánto efectivo debería haber y marca si hubo sobrante o faltante, local por local.

        El dueño revisa los cierres de todos sus locales sin tener que estar ahí.
    - id: "locales"
      eyebrow: "04 · Producto"
      title: "Locales, ferias y permisos en una sola plataforma"
      visual: "makila-stores"
      body: |
        Un almacén puede ser una bodega, un local fijo o una feria móvil. Cada persona ve solo sus menús y sus cajas: un vendedor de Tulcán no ve la caja de Quito.

        Hoy Makila es un producto: la misma plataforma sirve a varias empresas textiles, cada una con sus datos separados, y se ofrece en makila.io.
---

### Arquitectura

- **Backend:** Django y Django REST Framework sobre PostgreSQL, con vistas APIView y serializers separados para entrada y salida.
- **Frontend:** React con TypeScript y TanStack Query; menús que se arman según los módulos y permisos de cada usuario.
- **Varias empresas en una plataforma:** esquema compartido con `tenant_id` en cada tabla, middleware que identifica la empresa y un modelo de acceso por módulo.
- **Etiquetado:** etiquetas ZPL enviadas a impresoras Zebra, con código de barras o con chip RFID.
- **App móvil:** app Android en Kotlin para lectores RFID de mano (Chainway, Zebra y Ezscan).
- **Infraestructura:** VPS administrado con Coolify, Redis como caché, respaldos en Cloudflare R2 y monitoreo de errores con Sentry.

### Decisiones

- **Un código por unidad, no por producto:** cada rollo o prenda es un registro propio, lo que permite saber exactamente dónde está y qué pasó con ella.
- **Producto antes que proyecto a medida:** las diferencias entre clientes se resuelven con configuración y módulos, no con copias del código.
- **Permisos por menú y por caja:** cada local opera solo lo suyo y el dueño ve todo.
