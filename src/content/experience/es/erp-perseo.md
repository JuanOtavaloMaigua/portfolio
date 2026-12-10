---
company: "Kentex · Spazio"
role: "Full Stack Engineer (freelance)"
location: "Otavalo y Quito, Ecuador"
summary: "Plataforma propia sobre el ERP Perseo para una empresa textil y una ferretería."
order: 90
listed: false
start: 2025-01-01
story:
  title: "Kentex y Spazio: un sistema completo alrededor de Perseo"
  summary: "Perseo solo tenía una API. Sobre ella construí inventario con RFID, costos de importación, tareas, un CRM omnicanal con IA y dashboards propios para dos empresas."
  industry: "Textil y ferretería"
  stack:
    - "Django"
    - "Django REST Framework"
    - "React"
    - "TypeScript"
    - "PostgreSQL"
    - "API de Perseo"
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
  image: "/og/story/erp-perseo-es.jpg"
  infra: "kentex"
  dashboards: true
  blocks:
    - id: "perseo"
      eyebrow: "01 · Integración"
      title: "Perseo solo tenía una API: armé una copia que responde al instante"
      visual: "kentex-sync"
      body: |
        Kentex (telas) y Spazio (ferretería) llevan su contabilidad en Perseo, un ERP que no tiene modo web y solo ofrece una API. Consultar el stock directamente a Perseo podía tardar hasta 10 minutos.

        Armé un cron que, cada cierto tiempo, trae de Perseo facturas, clientes, cobros, productos y stock de las dos empresas y los guarda en una copia en PostgreSQL. Toda la plataforma lee de esa copia, así que las respuestas son inmediatas y Perseo sigue siendo la fuente oficial.
    - id: "inventario"
      eyebrow: "02 · Inventario"
      title: "Lo que Perseo no hace: traslados, etiquetas y toma física RFID"
      visual: "kentex-rfid"
      body: |
        Una segunda base de datos guarda los procesos internos que Perseo no tiene: las transferencias entre locales, la impresión de etiquetas, el etiquetado de importaciones y los módulos de rendimiento. Se sincroniza con la copia de Perseo, de modo que ambos mundos cuadran.

        En la toma física, un bodeguero recorre el almacén con un lector RFID; la app en Kotlin envía las lecturas y el sistema compara contra el stock de Perseo. El reporte muestra qué se encontró, qué no, y el detalle código por código.
    - id: "rendimiento"
      eyebrow: "03 · Analítica"
      title: "Rendimiento por línea, almacén y color"
      visual: "kentex-analytics"
      body: |
        Con las ventas y los costos en un mismo lugar, la analítica calcula la utilidad de cada línea de producto: cantidad vendida, stock en peso y en rollos, costo promedio, precio de venta y margen. Se filtra por línea, almacén, color y fechas, y se descarga a Excel.

        Las cifras de la imagen son de ejemplo; las reales se quedan en la empresa.
    - id: "contabilidad"
      eyebrow: "04 · Contabilidad"
      title: "El costo real de cada producto importado"
      visual: "kentex-costs"
      body: |
        Cada importación registra sus gastos: agente de aduana, almacenaje, estibaje, fletes marítimo y terrestre, aranceles, ISD y pólizas. El sistema los reparte entre los productos y calcula solo el costo unitario de cada uno, desde el precio FOB hasta los impuestos.

        Así el dueño sabe cuánto le cuesta de verdad cada tela antes de ponerle precio, y cuánto tiene que pagar de impuestos en cada importación.
    - id: "tareas"
      eyebrow: "05 · Tareas"
      title: "Las tareas del equipo, en el mismo sistema"
      visual: "kentex-planka"
      body: |
        Integré Planka, un gestor de tareas tipo kanban, dentro de la plataforma. Cada área tiene su tablero (marketing, contabilidad, importaciones, ventas, logística) y las reuniones semanales salen de ahí.

        Todo corre en el mismo servidor, administrado por mí con Coolify o Dokploy.
    - id: "crm"
      eyebrow: "06 · CRM"
      title: "Facebook, Instagram y WhatsApp en una sola bandeja"
      visual: "kentex-crm-flow"
      body: |
        El CRM se apoya en Chatwoot y en las integraciones con Meta: los mensajes de las páginas, de los anuncios y de los números de WhatsApp llegan a una sola bandeja, y cada vendedor está vinculado a su usuario del sistema.

        Agentes de IA, con modelos a través de OpenRouter, responden mensajes con el contexto real del cliente desde la copia de Perseo. Cuando se ingresa una tela en el etiquetado con sus fotos, un bot puede enviarla por WhatsApp a los clientes desde Chatwoot.
    - id: "embudos"
      eyebrow: "07 · Embudos"
      title: "Un embudo para cada tema: cobros, ventas y anuncios"
      visual: "kentex-crm"
      body: |
        Cada conversación entra al embudo que le corresponde, con su contexto: por ejemplo, en el de cobros la tarjeta del cliente ya trae su saldo y los días vencidos que vienen de Perseo.

        Desde el mismo menú se arman campañas de cobros y de anuncios, plantillas de WhatsApp y la asignación de vendedores. La captura usa datos de prueba.
    - id: "ia"
      eyebrow: "08 · IA"
      title: "Todos los datos del negocio, unidos con MCP propios"
      visual: "kentex-ai-flow"
      body: |
        La copia de Perseo, el etiquetado, los tableros de Planka y las redes sociales se conectan a la IA con servidores MCP propios: uno para Perseo, de solo lectura, y otro para Planka.

        Con eso, la IA no se queda en un reporte fijo como Power BI: se le pregunta en español y arma el dashboard que haga falta, cruzando ventas, cobros, inventario y tareas.
    - id: "chat"
      eyebrow: "09 · IA"
      title: "Un chat de IA dentro del sistema"
      visual: "kentex-ia"
      body: |
        El menú IA embebe Open WebUI con un agente Hermes que usa esos MCP. Gerencia pregunta cuánto se vendió, quién debe o qué tareas están atrasadas, y obtiene la respuesta con los datos reales.

        Más abajo, en los detalles técnicos, hay dashboards de ejemplo que puedes recorrer.
    - id: "accesos"
      eyebrow: "10 · Administración"
      title: "Cada persona ve solo lo suyo"
      visual: "kentex-access"
      body: |
        Los permisos se asignan por módulo a cada usuario, y su cuenta queda vinculada a su agente de Chatwoot, con la contraseña sincronizada.

        Todo, absolutamente todo, se respalda en Cloudflare R2 y se monitorea con Sentry y Grafana.
---

### Arquitectura

- **Dos bases PostgreSQL**: una copia de Perseo (solo lectura, alimentada por un cron ETL desde la API de Perseo) y una base de operaciones con lo que Perseo no tiene: transferencias, etiquetas, tomas físicas, importaciones y rendimiento.
- **Backend** en Django y Django REST Framework, con permisos por módulo y la integración con Chatwoot y Planka. **Frontend** en React y TypeScript.
- **App Android en Kotlin** para los lectores RFID de la toma física.
- **CRM** sobre Chatwoot, con WhatsApp Cloud API, Facebook e Instagram, embudos propios y agentes de IA que usan modelos vía OpenRouter.
- **IA**: servidores MCP propios para Perseo (solo lectura) y Planka, y Open WebUI con un agente Hermes embebido en el sistema.
- **Infraestructura**: un VPS administrado con Coolify o Dokploy, respaldos en Cloudflare R2 y monitoreo con Sentry y Grafana.

### Decisiones

- **Copiar en vez de consultar**: Perseo tardaba hasta 10 minutos en responder el stock. Una copia sincronizada por cron hace que la app, el CRM y la IA respondan al instante sin cargar a Perseo.
- **Separar copia y operaciones**: la copia se puede reconstruir desde Perseo en cualquier momento; los procesos propios viven aparte y se cruzan con ella.
- **Integrar antes que construir**: Chatwoot, Planka y Open WebUI ya resolvían bien su parte; el trabajo estuvo en unirlos con los datos y los usuarios del sistema.
- **Perseo en solo lectura**: el MCP de Perseo deja que la IA consulte los datos reales sin poder cambiar nada en el ERP.
