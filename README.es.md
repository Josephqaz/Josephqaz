<p align="right">
  <a href="README.md">English</a> · <strong>Español</strong>
</p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/header-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="./assets/header-light.svg">
  <img alt="Joseph Rhomandt, auditoría de seguridad y desarrollo backend" src="./assets/header-light.svg" width="100%">
</picture>

Ingeniero de sistemas en formación, enfocado en ciberseguridad ofensiva y defensiva y en desarrollo backend. Audito redes y aplicaciones web, y construyo los sistemas que después hay que proteger.

```bash
curl josephqaz.dev              # tarjeta en texto plano
curl josephqaz.dev/api/me       # perfil en JSON
curl josephqaz.dev/api/notas    # notas técnicas
```

## En qué trabajo

- Seguridad ofensiva: auditoría de redes y aplicaciones web, OSINT y pruebas de intrusión.
- Seguridad defensiva: hardening, monitoreo y planes de corrección siguiendo OWASP y NIST.
- Desarrollo backend: APIs REST, flujos asíncronos, integraciones y aplicaciones web.

## Proyectos

**Código abierto**

- [**Acopio**](https://github.com/Proyecto-IngSoftware/acopio): plataforma de coordinación logística para respuesta a desastres, con inventario compartido entre centros de acopio, umbrales y emparejamiento de déficit y superávit. Lideré la arquitectura y la integración. (`NestJS`, `TypeScript`, `Prisma`, `PostgreSQL`, `Docker`)
- [**MakerShop**](https://github.com/Josephqaz/MakerShop): aplicación web para negocios de productos personalizados con cotizaciones, pedidos, clientes e inventario. (`Full-Stack`, `API REST`)

**Producción (anonimizados)**

- **Plataforma interna de compras e inventario**: reemplaza un sistema heredado en PHP para requisiciones, aprobaciones por tope, órdenes de compra, kardex entre bodegas y activos asignados. (`Laravel 13`, `PHP 8.4`, `PostgreSQL 18`, `Docker`)
- **Servicio de ingesta de telemetría**: recibe, valida y persiste tramas de telemetría y alarmas de una flota de 259 vehículos eléctricos, con simulador de carga propio. (`Bun`, `TypeScript`, `Express`, `SQS FIFO`, `DynamoDB`)

## Herramientas

| Área | Herramientas |
| :--- | :--- |
| Reconocimiento y ofensiva | `Kali Linux`, `Nmap`, `Nessus`, `Shodan`, `OWASP ZAP`, `Wappalyzer`, `winPEAS / linPEAS`, `curl` |
| Backend y datos | `PHP`, `Laravel`, `TypeScript`, `Bun`, `NestJS`, `React`, `PostgreSQL`, `DynamoDB` |
| Infraestructura | `Docker`, `Cloudflare Workers`, `AWS SQS FIFO` |

## Notas técnicas recientes

Publicadas en [josephqaz.dev/notas](https://josephqaz.dev/notas/):

<!-- NOTES:START -->
- [Por qué definir límites y entregables evita que un proyecto se desborde](https://josephqaz.dev/notas/limites-alcance-y-entregables/) (`2026-11-25`)
- [Por qué no usé zap-baseline.py en un sitio en producción](https://josephqaz.dev/notas/por-que-no-use-zap-baseline/) (`2026-10-23`)
- [Swagger en producción: el mapa que le regalas al atacante](https://josephqaz.dev/notas/swagger-en-produccion/) (`2026-10-23`)
- [Por qué tu base de datos no debería escuchar en 0.0.0.0](https://josephqaz.dev/notas/base-de-datos-0-0-0-0/) (`2026-10-23`)
<!-- NOTES:END -->

## Contribuciones

- [**Humanizer**](https://github.com/blader/humanizer/issues/326): reporté un fallo en el modo de archivo de esta skill de Claude, y el proyecto lo corrigió.

## Contacto

Casos, proyectos y notas técnicas en [josephqaz.dev](https://josephqaz.dev).

- Correo: `contacto@josephqaz.dev`
- Reportes de seguridad: `security@josephqaz.dev`
- LinkedIn: [linkedin.com/in/josephrhomandt](https://co.linkedin.com/in/josephrhomandt)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Josephqaz/Josephqaz/output/snake-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/Josephqaz/Josephqaz/output/snake-light.svg">
  <img alt="Animación snake del grafo de contribuciones de GitHub" src="https://raw.githubusercontent.com/Josephqaz/Josephqaz/output/snake-light.svg" width="100%">
</picture>
