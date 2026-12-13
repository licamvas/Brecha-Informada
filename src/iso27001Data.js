// ==========================================================================
// BRECHA INFORMADA — Base Completa de los 93 Controles del Anexo A
// ISO/IEC 27001:2022 (3ª Edición)
// Incluye tres capas por control:
// 1. official: Texto normativo exacto del Cuadro A.1 de ISO/IEC 27001:2022
// 2. specialist: Criterio técnico, implementación (ISO 27002) y evidencia de auditoría
// 3. executive: Traducción ejecutiva sobria para gerencias y áreas no técnicas
// ==========================================================================

window.ISO27001_CONTROLS = [
  // ========================================================================
  // 5. CONTROLES ORGANIZATIVOS (37 CONTROLES: 5.1 a 5.37)
  // ========================================================================
  {
    code: "5.1",
    domain: "5",
    name: "Políticas de seguridad de la información",
    isNew2022: false,
    official: "La política de seguridad de la información y las políticas específicas del tema serán definidas, aprobadas por la gerencia, publicadas, comunicadas y reconocidas por el personal relevante y las partes interesadas relevantes, y revisadas a intervalos planificados y si ocurren cambios significativos.",
    specialist: "Estructurar un marco documental en dos niveles: una Política General del SGSI (aprobada por Alta Dirección) y políticas temáticas específicas (control de accesos, criptografía, respaldos, desarrollo seguro). Evidencia de auditoría: control de versiones, acta de aprobación directiva, registro de acuse de recibo del personal y revisión anual documentada.",
    executive: "Establece el marco normativo interno de la organización. La Dirección aprueba los lineamientos generales y cada área conoce las reglas operativas que debe cumplir para proteger la información del negocio."
  },
  {
    code: "5.2",
    domain: "5",
    name: "Funciones y responsabilidades de seguridad de la información",
    isNew2022: false,
    official: "Los roles y responsabilidades de seguridad de la información deben definirse y asignarse de acuerdo con las necesidades de la organización.",
    specialist: "Documentar una matriz RACI del SGSI que defina atribuciones del Comité de Seguridad, CISO/Oficial de Seguridad, Propietarios de Activos, Propietarios de Riesgos, Custodios (TI) y Auditoría Interna. Evidencia: cartas de designación y descriptores de cargo firmados.",
    executive: "Asigna formalmente quién responde por cada ámbito de la seguridad dentro de la empresa, evitando vacíos de responsabilidad entre TI, Recursos Humanos, Legal y las gerencias de línea."
  },
  {
    code: "5.3",
    domain: "5",
    name: "Separación de funciones",
    isNew2022: false,
    official: "Las funciones conflictivas y los ámbitos de responsabilidad conflictivos se separarán.",
    specialist: "Implementar segregación de tareas (SoD) en flujos críticos para prevenir fraude o error no detectado (ej. desarrollo vs. paso a producción; solicitud de acceso vs. aprobación; administración de sistemas vs. auditoría de logs). En equipos pequeños donde no sea viable segregar, implementar monitoreo compensatorio y revisión cruzada.",
    executive: "Impide que una sola persona controle de principio a fin un proceso crítico (como autorizar y ejecutar pagos, o programar y publicar cambios en sistemas) sin validación de un segundo responsable."
  },
  {
    code: "5.4",
    domain: "5",
    name: "Responsabilidades de gestión",
    isNew2022: false,
    official: "La gerencia requerirá que todo el personal aplique la seguridad de la información de acuerdo con la política de seguridad de la información establecida, las políticas y procedimientos específicos del tema de la organización.",
    specialist: "Verificar que las jefaturas supervisen el cumplimiento de controles en sus unidades, aprueben accesos con criterio de mínimo privilegio y aseguren la participación de sus equipos en las actividades del SGSI. Evidencia: revisiones periódicas de accesos por jefatura y actas de seguimiento.",
    executive: "Cada gerente o jefe de área es responsable de hacer cumplir las normas de seguridad dentro de su propio equipo y dar soporte a las medidas definidas por la empresa."
  },
  {
    code: "5.5",
    domain: "5",
    name: "Contacto con las autoridades",
    isNew2022: false,
    official: "La organización debe establecer y mantener contacto con las autoridades pertinentes.",
    specialist: "Mantener un procedimiento y directorio actualizado de notificación a autoridades reguladoras, CSIRT nacional, fuerzas de orden (brigada de cibercrimen), agencia de protección de datos y superintendencias sectoriales, detallando umbrales y plazos legales de reporte.",
    executive: "Define con antelación a qué organismos públicos, reguladores o policiales se debe acudir y en qué plazos legales en caso de sufrir un incidente relevante."
  },
  {
    code: "5.6",
    domain: "5",
    name: "Contacto con grupos de interés especial",
    isNew2022: false,
    official: "La organización debe establecer y mantener contacto con grupos de interés especial u otros foros especializados en seguridad y asociaciones profesionales.",
    specialist: "Suscribir al equipo de seguridad a listas de alertas (CSIRT, FIRST, OWASP, ISACs sectoriales, boletines de fabricantes) para recibir avisos tempranos de vulnerabilidades y compartir buenas prácticas defensivas.",
    executive: "Mantiene a los especialistas de la empresa conectados con foros profesionales y redes de alerta temprana del sector para anticipar riesgos emergentes."
  },
  {
    code: "5.7",
    domain: "5",
    name: "Inteligencia de amenazas",
    isNew2022: true,
    official: "La información relativa a las amenazas a la seguridad de la información se recopilará y analizará para producir información sobre amenazas.",
    specialist: "Control nuevo en 2022. Operacionalizar la inteligencia de amenazas en tres niveles: estratégico (tendencias de riesgo del sector para Dirección), táctico (TTPs / MITRE ATT&CK para ajustar reglas de detección) y operativo (IoCs, hashes, dominios e IPs maliciosas inyectados en SIEM/Firewall/EDR).",
    executive: "Recopila y analiza información sobre los ataques que están afectando al sector para ajustar las defensas de la empresa de forma preventiva."
  },
  {
    code: "5.8",
    domain: "5",
    name: "Seguridad de la información en la gestión de proyectos",
    isNew2022: false,
    official: "La seguridad de la información se integrará en la gestión del proyecto.",
    specialist: "Incorporar un hito obligatorio de evaluación de riesgos de seguridad en la metodología de gestión de proyectos (PMO/Agile), exigiendo revisión de arquitectura y cumplimiento de requisitos antes del paso a producción (Go-Live).",
    executive: "Asegura que todo nuevo proyecto comercial, operativo o tecnológico evalúe sus riesgos de seguridad desde la etapa de diseño y presupuesto, evitando correcciones tardías."
  },
  {
    code: "5.9",
    domain: "5",
    name: "Inventario de información y otros activos asociados",
    isNew2022: false,
    official: "Se elaborará y mantendrá un inventario de la información y otros activos asociados, incluidos los propietarios.",
    specialist: "Mantener un inventario actualizado (CMDB o matriz de activos) que incluya activos de información (bases de datos, procesos, documentación), software, hardware, servicios cloud y personas clave, vinculando cada activo a su Propietario de Activo y criticidad CID.",
    executive: "Registra cuáles son los sistemas, bases de datos y equipos que sustentan la operación de la empresa y quién es el responsable directo del resguardo de cada uno."
  },
  {
    code: "5.10",
    domain: "5",
    name: "Uso aceptable de la información y otros activos asociados",
    isNew2022: false,
    official: "Se identificarán, documentarán y aplicarán normas para el uso aceptable y los procedimientos para el manejo de la información y otros activos asociados.",
    specialist: "Formalizar la Política de Uso Aceptable (AUP) regulando el uso de correo corporativo, navegación web, dispositivos asignados, almacenamiento en nube y herramientas de IA generativa. Evidencia: documento firmado por cada colaborador en su carpeta laboral.",
    executive: "Establece las reglas claras sobre el uso correcto de las herramientas de trabajo (equipos, correo, internet e información interna) por parte de todo el personal."
  },
  {
    code: "5.11",
    domain: "5",
    name: "Devolución de activos",
    isNew2022: false,
    official: "El personal y otras partes interesadas, según corresponda, devolverán todos los activos de la organización en su poder al cambiar o terminar su empleo, contrato o acuerdo.",
    specialist: "Integrar en el flujo de desvinculación (Offboarding) entre RR.HH. y TI un acta de recepción conforme de hardware (portátiles, teléfonos, llaves FIDO2), credenciales físicas y eliminación de información corporativa en equipos BYOD.",
    executive: "Garantiza que cuando un trabajador o proveedor finaliza su vínculo con la empresa, devuelva formalmente todos los equipos, credenciales e información recibida."
  },
  {
    code: "5.12",
    domain: "5",
    name: "Clasificación de la información",
    isNew2022: false,
    official: "La información se clasificará de acuerdo con las necesidades de seguridad de la información de la organización en función de la confidencialidad, integridad, disponibilidad y los requisitos pertinentes de las partes interesadas.",
    specialist: "Definir un esquema de clasificación (ej. Público, Interno, Confidencial, Restringido) con criterios objetivos basados en impacto legal, financiero y operativo ante divulgación o alteración, asignando la responsabilidad de clasificar al Propietario del Activo.",
    executive: "Categoriza la información de la empresa según su nivel de sensibilidad para aplicar mayores resguardos a los datos estratégicos, financieros o personales."
  },
  {
    code: "5.13",
    domain: "5",
    name: "Etiquetado de la información",
    isNew2022: false,
    official: "Se elaborará y aplicará un conjunto adecuado de procedimientos para el etiquetado de la información de conformidad con el sistema de clasificación de la información adoptado por la organización.",
    specialist: "Implementar mecanismos de etiquetado tanto en activos digitales (metadatos, etiquetas de sensibilidad MIP/Purview en Microsoft 365, marcas de agua, encabezados) como en documentos físicos y medios extraíbles.",
    executive: "Identifica de manera visible el nivel de confidencialidad de los documentos y archivos para que cualquier persona sepa cómo debe manipularlos y con quién puede compartirlos."
  },
  {
    code: "5.14",
    domain: "5",
    name: "Transferencia de información",
    isNew2022: false,
    official: "Las reglas, procedimientos o acuerdos de transferencia de información deben estar en su lugar para todos los tipos de instalaciones de transferencia dentro de la organización y entre la organización y otras partes.",
    specialist: "Establecer controles técnicos y normativos para el intercambio de datos en tránsito: uso obligatorio de protocolos seguros (SFTP, HTTPS/TLS 1.3), cifrado de adjuntos sensibles, enlaces con expiración y acuerdos de intercambio de datos con terceros.",
    executive: "Regula cómo se envía y recibe información confidencial dentro y fuera de la empresa para evitar que sea interceptada o enviada a destinatarios incorrectos."
  },
  {
    code: "5.15",
    domain: "5",
    name: "Control de acceso",
    isNew2022: false,
    official: "Las reglas para controlar el acceso físico y lógico a la información y otros activos asociados se establecerán e implementarán sobre la base de los requisitos comerciales y de seguridad de la información.",
    specialist: "Diseñar e implementar una Política de Control de Accesos basada en roles (RBAC) o atributos (ABAC), aplicando estrictamente los principios de mínimo privilegio (Least Privilege) y necesidad de saber (Need-to-Know) con denegación por defecto.",
    executive: "Asegura que cada trabajador o externo tenga acceso únicamente a los sistemas, carpetas e instalaciones que requiere para desempeñar sus funciones."
  },
  {
    code: "5.16",
    domain: "5",
    name: "Gestión de identidades",
    isNew2022: false,
    official: "Se gestionará todo el ciclo de vida de las identidades.",
    specialist: "Gestionar centralizadamente (IdP / Active Directory / Entra ID) el ciclo completo de identidades humanas y no humanas (cuentas de servicio/APIs): provisión formal, modificación por cambio de rol, deshabilitación inmediata al cese y prohibición de cuentas genéricas sin trazabilidad nominal.",
    executive: "Administra las cuentas de usuario desde que una persona ingresa a la organización hasta su salida, asegurando que cada acción en los sistemas sea trazable a un responsable individual."
  },
  {
    code: "5.17",
    domain: "5",
    name: "Información de autenticación",
    isNew2022: false,
    official: "La asignación y gestión de la información de autenticación se controlará mediante un proceso de gestión, incluido el asesoramiento al personal sobre el tratamiento adecuado de la información de autenticación.",
    specialist: "Aplicar estándares técnicos de contraseñas y secretos (longitud mínima, bloqueo ante fuerza bruta, prohibición de claves por defecto, rotación de credenciales comprometidas, entrega segura de contraseñas iniciales con cambio forzado y bóvedas de secretos).",
    executive: "Establece los requisitos para crear, entregar y resguardar contraseñas, certificados y llaves de acceso de forma segura en toda la organización."
  },
  {
    code: "5.18",
    domain: "5",
    name: "Derechos de acceso",
    isNew2022: false,
    official: "Los derechos de acceso a la información y otros activos asociados se aprovisionarán, revisarán, modificarán y eliminarán de acuerdo con la política y las reglas específicas del tema de la organización sobre el control de acceso.",
    specialist: "Ejecutar flujos documentados de alta, modificación y revocación de permisos con aprobación del Propietario del Activo, junto con campañas periódicas de recertificación de accesos (Access Reviews semestrales o trimestrales para cuentas privilegiadas).",
    executive: "Exige autorizar formalmente cada permiso otorgado, retirarlo de inmediato cuando alguien cambia de cargo o se desvincula, y auditar periódicamente quién tiene acceso a qué."
  },
  {
    code: "5.19",
    domain: "5",
    name: "Seguridad de la información en las relaciones con los proveedores",
    isNew2022: false,
    official: "Se definirán e implementarán procesos y procedimientos para gestionar los riesgos de seguridad de la información asociados con el uso de los productos o servicios del proveedor.",
    specialist: "Implementar un proceso de gestión de riesgos de terceros (TPRM): homologación previa mediante cuestionarios de debida diligencia, clasificación de proveedores según el nivel de acceso a datos o infraestructura y registro de proveedores críticos.",
    executive: "Evalúa el nivel de seguridad de los proveedores y contratistas antes de adjudicarles servicios que involucren acceso a datos o sistemas de la empresa."
  },
  {
    code: "5.20",
    domain: "5",
    name: "Abordar la seguridad de la información dentro de los acuerdos con proveedores",
    isNew2022: false,
    official: "Los requisitos pertinentes de seguridad de la información se establecerán y acordarán con cada proveedor en función del tipo de relación con el proveedor.",
    specialist: "Incorporar anexos contractuales de seguridad y protección de datos (DPA) que estipulen: confidencialidad, controles mínimos exigidos, notificación de incidentes en plazo definido (ej. < 24h), derecho a auditoría, subcontratación y devolución/borrado de datos al término.",
    executive: "Dejar establecido por contrato las obligaciones de seguridad, confidencialidad y tiempos de respuesta ante incidentes que debe cumplir cada proveedor."
  },
  {
    code: "5.21",
    domain: "5",
    name: "Gestión de la seguridad de la información en la cadena de suministro de las TIC",
    isNew2022: false,
    official: "Se definirán y aplicarán procesos y procedimientos para gestionar los riesgos de seguridad de la información asociados a la cadena de suministro de productos y servicios de TIC.",
    specialist: "Evaluar riesgos de cadena de suministro en hardware y software: exigir trazabilidad de componentes (SBOM cuando aplique), verificar integridad mediante firmas criptográficas, adquirir equipamiento solo por canales oficiales y validar controles de subprocesadores cloud.",
    executive: "Controla el riesgo de que un ataque informático ingrese a la empresa a través de las herramientas tecnológicas, software o subcontratistas de nuestros proveedores."
  },
  {
    code: "5.22",
    domain: "5",
    name: "Monitoreo, revisión y gestión del cambio de los servicios de los proveedores",
    isNew2022: false,
    official: "La organización debe monitorear, revisar, evaluar y gestionar regularmente el cambio en las prácticas de seguridad de la información del proveedor y la prestación de servicios.",
    specialist: "Realizar seguimiento periódico a proveedores críticos: revisión de informes de cumplimiento (SOC 2 Tipo II, ISO 27001 vigente), evaluación de SLAs, revisión de incidentes reportados y reevaluación ante cambios en el alcance del servicio.",
    executive: "Supervisa de manera continua que los proveedores contratados mantengan sus estándares de seguridad y cumplan los niveles de servicio acordados a lo largo del tiempo."
  },
  {
    code: "5.23",
    domain: "5",
    name: "Seguridad de la información para el uso de servicios en la nube",
    isNew2022: true,
    official: "Los procesos de adquisición, uso, gestión y salida de los servicios en la nube se establecerán de acuerdo con los requisitos de seguridad de la información de la organización.",
    specialist: "Control nuevo en 2022. Documentar la matriz de responsabilidad compartida para cada entorno IaaS/PaaS/SaaS, aplicar controles de postura en la nube (CSPM), definir ubicación geográfica de datos, respaldo independiente y plan de salida/reversibilidad para evitar dependencia crítica (Vendor Lock-in).",
    executive: "Regula la contratación, configuración segura y estrategia de salida de los servicios en la nube (como AWS, Azure, Google Cloud o plataformas SaaS), delimitando qué protege el proveedor y qué debe proteger la empresa."
  },
  {
    code: "5.24",
    domain: "5",
    name: "Planificación y preparación de la gestión de incidentes de seguridad de la información",
    isNew2022: false,
    official: "La organización debe planificar y prepararse para gestionar incidentes de seguridad de la información definiendo, estableciendo y comunicando procesos, roles y responsabilidades de gestión de incidentes de seguridad de la información.",
    specialist: "Documentar el Plan de Respuesta a Incidentes (IRP), conformar el equipo CSIRT/Comité de Crisis, definir flujos de escalamiento internos y externos, y realizar ejercicios de simulación (Tabletop Exercises) periódicos.",
    executive: "Prepara a la organización con un protocolo claro, roles asignados y canales de comunicación listos para actuar de forma coordinada cuando ocurra un incidente de seguridad."
  },
  {
    code: "5.25",
    domain: "5",
    name: "Evaluación y decisión sobre eventos de seguridad de la información",
    isNew2022: false,
    official: "La organización debe evaluar los eventos de seguridad de la información y decidir si deben clasificarse como incidentes de seguridad de la información.",
    specialist: "Establecer un procedimiento de triage y una matriz de clasificación por severidad (Crítica, Alta, Media, Baja) para analizar alertas y eventos reportados, determinando formalmente cuáles constituyen un incidente de seguridad.",
    executive: "Permite evaluar rápidamente cualquier alerta o anomalía reportada para distinguir una falsa alarma de un incidente real y activar el nivel de respuesta adecuado."
  },
  {
    code: "5.26",
    domain: "5",
    name: "Respuesta a incidentes de seguridad de la información",
    isNew2022: false,
    official: "Los incidentes de seguridad de la información se responderán de acuerdo con los procedimientos documentados.",
    specialist: "Ejecutar playbooks de respuesta (detección, contención, erradicación, recuperación y comunicación) registrando la bitácora cronológica de acciones tomadas y las notificaciones pertinentes.",
    executive: "Asegura que, ante un ciberataque o filtración, el equipo técnico y directivo ejecute pasos probados para contener el daño y restablecer la operación en el menor tiempo posible."
  },
  {
    code: "5.27",
    domain: "5",
    name: "Aprender de los incidentes de seguridad de la información",
    isNew2022: false,
    official: "Los conocimientos adquiridos en los incidentes de seguridad de la información se utilizarán para reforzar y mejorar los controles de seguridad de la información.",
    specialist: "Realizar revisiones post-incidente (Post-Mortem / Lessons Learned) para identificar la causa raíz técnica y organizativa, actualizando la matriz de riesgos, reglas de detección y controles preventivos.",
    executive: "Convierte cada incidente ocurrido en una mejora concreta de los procesos y defensas de la empresa para evitar que el mismo fallo vuelva a repetirse."
  },
  {
    code: "5.28",
    domain: "5",
    name: "Obtención de pruebas",
    isNew2022: false,
    official: "La organización debe establecer e implementar procedimientos para la identificación, recopilación, adquisición y preservación de evidencia relacionada con eventos de seguridad de la información.",
    practical: "",
    specialist: "Definir procedimientos de preservación forense digital (volcado de memoria, imágenes de disco bit a bit, cálculo de hashes SHA-256, resguardo de logs inmutables y registro de cadena de custodia) para garantizar admisibilidad en procesos legales o periciales.",
    executive: "Garantiza que las pruebas técnicas de un incidente se recolecten y resguarden sin alteraciones por si la empresa necesita iniciar acciones legales, reclamar seguros o responder ante fiscalizadores."
  },
  {
    code: "5.29",
    domain: "5",
    name: "Seguridad de la información durante la interrupción",
    isNew2022: false,
    official: "La organización debe planificar cómo mantener la seguridad de la información en un nivel apropiado durante la interrupción.",
    specialist: "Asegurar que los procedimientos de contingencia y sitios alternativos de operación mantengan controles de acceso, cifrado y registro equivalentes (o controles compensatorios aprobados) durante una crisis operativa.",
    executive: "Evita que, por la urgencia de operar en modo de contingencia o emergencia, se desactiven las medidas esenciales de protección de datos."
  },
  {
    code: "5.30",
    domain: "5",
    name: "Preparación de las TIC para la continuidad de las actividades",
    isNew2022: true,
    official: "La preparación para las TIC se planificará, aplicará, mantendrá y probará sobre la base de los objetivos de continuidad de las actividades y los requisitos de continuidad de las TIC.",
    specialist: "Control nuevo en 2022 (alineado con ISO 27031 / ISO 22301). Alinear el Plan de Recuperación ante Desastres Tecnológicos (DRP) con el Análisis de Impacto al Negocio (BIA), validando mediante pruebas periódicas documentadas el cumplimiento del RTO (Recovery Time Objective) y RPO (Recovery Point Objective).",
    executive: "Asegura y prueba periódicamente que la infraestructura tecnológica pueda recuperarse dentro de los tiempos máximos de caída que el negocio puede tolerar."
  },
  {
    code: "5.31",
    domain: "5",
    name: "Requisitos legales, estatutarios, reglamentarios y contractuales",
    isNew2022: false,
    official: "Los requisitos legales, estatutarios, reglamentarios y contractuales relevantes para la seguridad de la información y el enfoque de la organización para cumplir con estos requisitos deben identificarse, documentarse y mantenerse actualizados.",
    specialist: "Mantener la Matriz de Cumplimiento Legal, Regulatorio y Contractual del SGSI, identificando artículos aplicables (leyes de ciberseguridad, delitos informáticos, protección de datos, normativas sectoriales y cláusulas de clientes) y el control interno que da cumplimiento a cada uno.",
    executive: "Mantiene identificadas y al día todas las leyes, normativas sectoriales y obligaciones contractuales con clientes para evitar sanciones legales o incumplimientos comerciales."
  },
  {
    code: "5.32",
    domain: "5",
    name: "Derechos de propiedad intelectual",
    isNew2022: false,
    official: "La organización aplicará procedimientos apropiados para proteger los derechos de propiedad intelectual.",
    specialist: "Llevar control de licenciamiento de software comercial y código abierto (cumplimiento de licencias OSS), prohibir software sin licencia mediante controles de endpoint y resguardar la propiedad intelectual de los desarrollos y activos propios.",
    executive: "Asegura el uso exclusivo de software debidamente licenciado y protege legalmente los desarrollos, marcas y activos intelectuales propios de la organización."
  },
  {
    code: "5.33",
    domain: "5",
    name: "Protección de registros",
    isNew2022: false,
    official: "Los registros estarán protegidos contra pérdida, destrucción, falsificación, acceso no autorizado y divulgación no autorizada.",
    specialist: "Establecer una tabla de retención documental y controles de almacenamiento íntegro (WORM / inmutabilidad, indexación, cifrado y respaldo) para registros contables, legales, logs de auditoría y evidencias del SGSI según los plazos legales.",
    executive: "Resguarda los documentos y registros oficiales de la empresa contra pérdidas, adulteraciones o accesos indebidos durante todo el periodo que exige la ley."
  },
  {
    code: "5.34",
    domain: "5",
    name: "Privacidad y protección de la información de identificación personal (PII)",
    isNew2022: false,
    official: "La organización debe identificar y cumplir con los requisitos relacionados con la preservación de la privacidad y la protección de la PII de acuerdo con las leyes y regulaciones aplicables y los requisitos contractuales.",
    specialist: "Integrar controles técnicos y organizativos de privacidad (alineados con ISO 27701 / GDPR / legislación local): Registro de Actividades de Tratamiento (RAT), minimización de datos, gestión de derechos de los titulares (ARCO+) y evaluaciones de impacto de privacidad (DPIA).",
    executive: "Garantiza el tratamiento lícito y seguro de los datos personales de clientes, colaboradores y proveedores conforme a la legislación de privacidad vigente."
  },
  {
    code: "5.35",
    domain: "5",
    name: "Examen independiente de la seguridad de la información",
    isNew2022: false,
    official: "El enfoque de la organización para gestionar la seguridad de la información y su implementación, incluidas las personas, los procesos y las tecnologías, se revisará de forma independiente a intervalos planificados o cuando se produzcan cambios significativos.",
    specialist: "Planificar y ejecutar auditorías internas objetivas, evaluaciones de terceros independientes y pruebas técnicas de seguridad (Pentesting / Red Team) por profesionales que no sean responsables directos de la operación auditada.",
    executive: "Somete el sistema de seguridad a revisiones periódicas por auditores o especialistas independientes para obtener una visión objetiva de su efectividad real."
  },
  {
    code: "5.36",
    domain: "5",
    name: "Cumplimiento de políticas, reglas y estándares para la seguridad de la información",
    isNew2022: false,
    official: "El cumplimiento de la política de seguridad de la información de la organización, las políticas, reglas y estándares específicos del tema se revisarán regularmente.",
    specialist: "Realizar revisiones periódicas de cumplimiento técnico y operativo (escaneos de cumplimiento de configuración, revisión de controles por área) y gestionar las desviaciones mediante planes de acción o excepciones de riesgo formalmente aprobadas.",
    executive: "Verifica de forma regular que las políticas y normas internas no se queden solo en el papel, sino que se cumplan efectivamente en todas las áreas."
  },
  {
    code: "5.37",
    domain: "5",
    name: "Procedimientos operativos documentados",
    isNew2022: false,
    official: "Los procedimientos operativos de las instalaciones de tratamiento de la información se documentarán y se pondrán a disposición del personal que los necesite.",
    specialist: "Documentar procedimientos operativos estándar (SOPs / Runbooks) para tareas críticas de TI y seguridad (gestión de parches, respaldos, provisión de cuentas, monitoreo, manejo de errores), sujetos a control documental (Cláusula 7.5).",
    executive: "Documenta el paso a paso de las operaciones técnicas y de seguridad críticas para asegurar continuidad operativa y evitar depender de una sola persona."
  },

  // ========================================================================
  // 6. CONTROLES DE PERSONAS (8 CONTROLES: 6.1 a 6.8)
  // ========================================================================
  {
    code: "6.1",
    domain: "6",
    name: "Chequeo (Verificación de antecedentes)",
    isNew2022: false,
    official: "Las verificaciones de antecedentes de todos los candidatos a convertirse en personal se llevarán a cabo antes de unirse a la organización y de manera continua teniendo en cuenta las leyes, regulaciones y ética aplicables y serán proporcionales a los requisitos comerciales, la clasificación de la información a la que se accederá y los riesgos percibidos.",
    specialist: "Establecer con RR.HH. un procedimiento de validación pre-empleo proporcional a la criticidad del cargo (verificación de identidad, títulos académicos, referencias laborales y antecedentes permitidos por la legislación laboral aplicable), dejando registro auditable en el expediente de contratación.",
    executive: "Coordina con Recursos Humanos la validación formal de referencias y credenciales de los candidatos antes de su ingreso, especialmente para cargos con acceso a información o sistemas críticos."
  },
  {
    code: "6.2",
    domain: "6",
    name: "Términos y condiciones de empleo",
    isNew2022: false,
    official: "Los acuerdos contractuales de empleo establecerán las responsabilidades del personal y de la organización para la seguridad de la información.",
    specialist: "Revisar junto al área Legal y RR.HH. que los contratos laborales y de prestación de servicios incluyan cláusulas explícitas sobre confidencialidad, propiedad intelectual, protección de datos y obligatoriedad de cumplir las políticas del SGSI.",
    executive: "Incorpora formalmente en los contratos de trabajo las obligaciones y responsabilidades de cada colaborador respecto al cuidado de la información de la empresa."
  },
  {
    code: "6.3",
    domain: "6",
    name: "Concienciación, educación y capacitación sobre seguridad de la información",
    isNew2022: false,
    official: "El personal de la organización y las partes interesadas pertinentes recibirán concienciación, educación y capacitación apropiadas sobre seguridad de la información y actualizaciones periódicas de la política de seguridad de la información de la organización, políticas y procedimientos específicos del tema, según sea relevante para su función laboral.",
    specialist: "Ejecutar un Programa Anual de Concientización y Capacitación segmentado por rol (inducción obligatoria en Onboarding, formación general periódica, formación técnica para TI/desarrollo y ejercicios prácticos de ingeniería social), midiendo cobertura y calificación.",
    executive: "Forma y entrena de manera continua a todo el personal para que reconozca amenazas cotidianas (como engaños por correo o fraude) y aplique prácticas seguras en su puesto."
  },
  {
    code: "6.4",
    domain: "6",
    name: "Proceso disciplinario",
    isNew2022: false,
    official: "Se formalizará y comunicará un proceso disciplinario para tomar medidas contra el personal y otras partes interesadas relevantes que hayan cometido una violación de la política de seguridad de la información.",
    specialist: "Alinear las políticas del SGSI con el Reglamento Interno de Orden, Higiene y Seguridad y la legislación laboral, definiendo una graduación objetiva de medidas ante incumplimientos graves o negligentes, preservando evidencia y debido proceso.",
    executive: "Define en el reglamento interno de la empresa las consecuencias formales y proporcionales ante incumplimientos graves o intencionales de las políticas de seguridad."
  },
  {
    code: "6.5",
    domain: "6",
    name: "Responsabilidades después de la terminación o cambio de empleo",
    isNew2022: false,
    official: "Las responsabilidades y deberes de seguridad de la información que siguen siendo válidos después de la terminación o cambio de empleo se definirán, harán cumplir y comunicarán al personal pertinente y otras partes interesadas.",
    specialist: "Incluir en los contratos, acuerdos de confidencialidad y documentos de desvinculación/cambio de rol la vigencia post-contractual del deber de reserva sobre secretos empresariales e información confidencial.",
    executive: "Deja establecido legalmente que el deber de confidencialidad sobre la información conocida por un trabajador se mantiene vigente incluso después de dejar la empresa."
  },
  {
    code: "6.6",
    domain: "6",
    name: "Acuerdos de confidencialidad o no divulgación",
    isNew2022: false,
    official: "Los acuerdos de confidencialidad o no divulgación que reflejen las necesidades de la organización en materia de protección de la información serán identificados, documentados, revisados periódicamente y firmados por el personal y otras partes interesadas pertinentes.",
    specialist: "Gestionar plantillas aprobadas por Legal de Acuerdos de No Divulgación (NDA) para empleados, contratistas, proveedores y terceros en fase de negociación previa, manteniendo registro centralizado y revisión periódica de sus términos.",
    executive: "Exige la firma de acuerdos de confidencialidad (NDA) antes de compartir información reservada con colaboradores, asesores externos o potenciales proveedores."
  },
  {
    code: "6.7",
    domain: "6",
    name: "Trabajo remoto",
    isNew2022: false,
    official: "Las medidas de seguridad se implementarán cuando el personal trabaje de forma remota para proteger la información accedida, procesada o almacenada fuera de las instalaciones de la organización.",
    specialist: "Establecer controles técnicos y normativos para teletrabajo: uso obligatorio de VPN con MFA o arquitectura Zero Trust (ZTNA), cifrado de disco completo en endpoints, bloqueo de pantalla, prohibición de redes públicas inseguras y resguardo físico del equipamiento.",
    executive: "Regula las condiciones técnicas y de cuidado que deben cumplirse al trabajar desde el hogar o en tránsito para que la información esté igual de protegida que en la oficina."
  },
  {
    code: "6.8",
    domain: "6",
    name: "Informes de eventos de seguridad de la información",
    isNew2022: false,
    official: "La organización debe proporcionar un mecanismo para que el personal informe los eventos de seguridad de la información observados o sospechosos a través de los canales apropiados de manera oportuna.",
    specialist: "Habilitar y difundir canales ágiles de reporte (botón de reporte de phishing en correo, portal de tickets, correo y teléfono de guardia CSIRT interno), instruyendo al personal a reportar anomalías, extravíos o incidentes sin demora.",
    executive: "Proporciona a todos los trabajadores un canal directo y conocido para avisar de inmediato ante cualquier correo sospechoso, anomalía técnica o pérdida de un equipo."
  },

  // ========================================================================
  // 7. CONTROLES FÍSICOS (14 CONTROLES: 7.1 a 7.14)
  // ========================================================================
  {
    code: "7.1",
    domain: "7",
    name: "Perímetros de seguridad física",
    isNew2022: false,
    official: "Los perímetros de seguridad se definirán y utilizarán para proteger las zonas que contengan información y otros activos asociados.",
    specialist: "Definir anillos de seguridad física en las instalaciones (acceso general, áreas administrativas y áreas críticas como salas de servidores/racks) con barreras físicas acordes al nivel de riesgo.",
    executive: "Delimita físicamente las áreas públicas, las zonas de trabajo interno y las salas técnicas restringidas dentro de las oficinas o instalaciones."
  },
  {
    code: "7.2",
    domain: "7",
    name: "Entrada física",
    isNew2022: false,
    official: "Las zonas seguras estarán protegidas por controles de entrada y puntos de acceso adecuados.",
    specialist: "Implementar control de acceso físico electrónico (tarjetas RFID/biometría) con registro de auditoría de entradas/salidas, bitácora obligatoria de visitantes, entrega de credenciales temporales diferenciadas y acompañamiento permanente a externos.",
    executive: "Controla y registra el ingreso físico de empleados, proveedores y visitas a las instalaciones, asegurando que solo personal autorizado acceda a zonas sensibles."
  },
  {
    code: "7.3",
    domain: "7",
    name: "Asegurar oficinas, habitaciones e instalaciones",
    isNew2022: false,
    official: "Se diseñará y aplicará la seguridad física de las oficinas, salas e instalaciones.",
    specialist: "Proteger salas de procesamiento, gabinetes de comunicaciones y archivos documentales con cerraduras de seguridad, evitando señalética externa que exponga la ubicación de activos críticos.",
    executive: "Asegura que las oficinas, salas de reuniones, archivos físicos y cuartos técnicos cuenten con cerraduras y resguardos adecuados."
  },
  {
    code: "7.4",
    domain: "7",
    name: "Monitoreo de seguridad física",
    isNew2022: true,
    official: "Los locales serán monitoreados continuamente para detectar el acceso físico no autorizado.",
    specialist: "Control nuevo en 2022. Implementar supervisión continua de instalaciones críticas mediante sistemas de videovigilancia (CCTV), sensores de apertura de puertas/racks, alarmas de intrusión y guardias, resguardando los registros de video según la política de retención.",
    executive: "Monitorea de forma continua los accesos y zonas críticas mediante cámaras y sistemas de alarma para detectar y responder ante ingresos físicos no autorizados."
  },
  {
    code: "7.5",
    domain: "7",
    name: "Protección contra amenazas físicas y ambientales",
    isNew2022: false,
    official: "Se diseñará y aplicará la protección contra las amenazas físicas y medioambientales, como las catástrofes naturales y otras amenazas físicas intencionadas o no intencionales a las infraestructuras.",
    specialist: "Instalar detección temprana de humo/temperatura, sistemas de extinción aptos para equipamiento electrónico (agentes limpios/CO2), sensores de inundación y protecciones antisísmicas en racks de servidores.",
    executive: "Protege las instalaciones y centros de datos frente a incendios, inundaciones, sismos u otras contingencias ambientales."
  },
  {
    code: "7.6",
    domain: "7",
    name: "Trabajar en zonas seguras",
    isNew2022: false,
    official: "Se diseñarán y aplicarán medidas de seguridad para trabajar en zonas seguras.",
    specialist: "Regular las normas operativas dentro de áreas de alta seguridad (centros de cómputo, bóvedas): prohibición de ingreso sin supervisión, restricción de dispositivos de grabación/fotografía y cierre de áreas cuando se encuentren desocupadas.",
    executive: "Establece normas estrictas de supervisión y comportamiento para el personal o técnicos que deban realizar labores dentro de salas de servidores o áreas restringidas."
  },
  {
    code: "7.7",
    domain: "7",
    name: "Escritorio claro y pantalla clara",
    isNew2022: false,
    official: "Se definirán y aplicarán adecuadamente normas de escritorio claras para los papeles y los soportes de almacenamiento extraíbles y normas claras sobre pantallas para las instalaciones de tratamiento de la información.",
    specialist: "Forzar por política de grupo (GPO/MDM) el bloqueo automático de sesión por inactividad, instruir el bloqueo manual al ausentarse, resguardar bajo llave documentación física sensible y asegurar el retiro inmediato de impresiones.",
    executive: "Exige bloquear la pantalla del computador al ausentarse del puesto y no dejar documentos confidenciales ni dispositivos de almacenamiento expuestos sobre los escritorios."
  },
  {
    code: "7.8",
    domain: "7",
    name: "Emplazamiento y protección de equipos",
    isNew2022: false,
    official: "El equipo deberá estar colocado de forma segura y protegida.",
    specialist: "Ubicar servidores, switches y puntos de red en gabinetes cerrados, lejos de áreas de tránsito público, controlando temperatura, humedad y exposición visual de pantallas en zonas de atención.",
    executive: "Ubica el equipamiento tecnológico en lugares seguros y climatizados, reduciendo el riesgo de daños accidentales, robo o visualización no autorizada."
  },
  {
    code: "7.9",
    domain: "7",
    name: "Seguridad de los activos fuera de las instalaciones",
    isNew2022: false,
    official: "Los activos externos estarán protegidos.",
    specialist: "Aplicar controles de protección a portátiles, dispositivos móviles y equipamiento utilizado fuera de las sedes: cifrado completo de almacenamiento, capacidad de borrado remoto (Remote Wipe), registro de salida de activos y pautas de custodia en traslados.",
    executive: "Protege los computadores portátiles, teléfonos y equipos que salen de la oficina mediante cifrado, borrado remoto en caso de robo y normas de custodia en viajes."
  },
  {
    code: "7.10",
    domain: "7",
    name: "Medios de almacenamiento",
    isNew2022: false,
    official: "Los medios de almacenamiento se gestionarán durante todo su ciclo de vida de adquisición, uso, transporte y eliminación de acuerdo con el esquema de clasificación y los requisitos de manipulación de la organización.",
    specialist: "Restringir o bloquear puertos de almacenamiento extraíble (USB) por política de endpoint salvo excepción justificada con cifrado obligatorio, llevando inventario y actas de destrucción segura de discos y cintas.",
    executive: "Controla el uso, traslado y destrucción segura de discos duros, cintas de respaldo y memorias USB para evitar extravíos o filtraciones de información."
  },
  {
    code: "7.11",
    domain: "7",
    name: "Utilidades de apoyo",
    isNew2022: false,
    official: "Las instalaciones de tratamiento de la información deberán estar protegidas contra fallos de suministro eléctrico y otras interrupciones causadas por fallos en los servicios públicos de apoyo.",
    specialist: "Implementar respaldo eléctrico (UPS y grupo electrógeno con pruebas periódicas de carga), climatización redundante en salas técnicas y doble acometida de telecomunicaciones.",
    executive: "Garantiza el suministro continuo de energía eléctrica, climatización y telecomunicaciones para que los sistemas críticos no se detengan ante cortes de servicios básicos."
  },
  {
    code: "7.12",
    domain: "7",
    name: "Seguridad del cableado",
    isNew2022: false,
    official: "Los cables que transporten energía, datos o servicios de información de apoyo estarán protegidos contra interceptaciones, interferencias o daños.",
    specialist: "Separar el tendido eléctrico del cableado de datos para evitar interferencia electromagnética, utilizar canalizaciones cerradas, etiquetar puntos de red y deshabilitar bocas de red no utilizadas en áreas comunes.",
    executive: "Resguarda y ordena el cableado eléctrico y de red de las instalaciones para prevenir desconexiones accidentales, daños físicos o intervenciones no autorizadas."
  },
  {
    code: "7.13",
    domain: "7",
    name: "Mantenimiento de equipos",
    isNew2022: false,
    official: "El equipo deberá mantenerse correctamente para garantizar la disponibilidad, integridad y confidencialidad de la información.",
    specialist: "Ejecutar un plan anual de mantenimiento preventivo y correctivo para hardware crítico, UPS y climatización con proveedores autorizados, supervisando las intervenciones y sanitizando discos si un equipo sale a taller externo.",
    executive: "Planifica y registra el mantenimiento técnico periódico de los equipos e infraestructura crítica para prevenir fallas inesperadas."
  },
  {
    code: "7.14",
    domain: "7",
    name: "Eliminación segura o reutilización del equipo",
    isNew2022: false,
    official: "Los elementos del equipo que contengan medios de almacenamiento se verificarán para garantizar que los datos confidenciales y el software con licencia se hayan eliminado o sobrescrito de forma segura antes de su eliminación o reutilización.",
    specialist: "Aplicar procedimientos de sanitización lógica (sobrescritura estándar NIST SP 800-88 / borrado criptográfico) o destrucción física certificada de unidades de almacenamiento antes de dar de baja, devolver en leasing o reasignar equipos.",
    executive: "Asegura el borrado definitivo y certificado de toda la información antes de desechar, devolver en arriendo, donar o reasignar cualquier computador o servidor."
  },

  // ========================================================================
  // 8. CONTROLES TECNOLÓGICOS (34 CONTROLES: 8.1 a 8.34)
  // ========================================================================
  {
    code: "8.1",
    domain: "8",
    name: "Dispositivos de punto final de usuario",
    isNew2022: false,
    official: "Se protegerá la información almacenada, tratada o accesible a través de dispositivos de punto final de usuario.",
    specialist: "Gestionar todos los endpoints mediante consola centralizada (MDM/UEM), forzando cifrado de disco (BitLocker/FileVault), EDR activo, firewall local, actualizaciones automáticas y políticas estrictas si se permite modalidad BYOD (contenedorización).",
    executive: "Protege de forma centralizada todos los computadores y teléfonos utilizados por el personal mediante cifrado, protección antimalware y administración remota."
  },
  {
    code: "8.2",
    domain: "8",
    name: "Derechos de acceso privilegiados",
    isNew2022: false,
    official: "Se restringirá y gestionará la asignación y el uso de derechos de acceso privilegiados.",
    specialist: "Revocar privilegios de administrador local en estaciones de usuario; obligar al personal de TI a usar cuentas administrativas dedicadas separadas de su cuenta de correo diaria; implementar soluciones PAM/PIM (Just-in-Time access) y auditar toda elevación de privilegios.",
    executive: "Restringe y monitorea estrictamente las cuentas con permisos de 'Administrador Total' para reducir el impacto en caso de robo de credenciales."
  },
  {
    code: "8.3",
    domain: "8",
    name: "Restricción de acceso a la información",
    isNew2022: false,
    official: "El acceso a la información y otros activos asociados se restringirá de acuerdo con la política de control de acceso establecida sobre temas específicos.",
    specialist: "Configurar listas de control de acceso (ACLs), permisos de bases de datos, segmentación de repositorios documentales y controles de acceso condicional según la clasificación de los activos.",
    executive: "Aplica restricciones técnicas en los sistemas y carpetas para que cada usuario solo pueda visualizar o modificar los datos propios de su función."
  },
  {
    code: "8.4",
    domain: "8",
    name: "Acceso al código fuente",
    isNew2022: false,
    official: "El acceso de lectura y escritura al código fuente, las herramientas de desarrollo y las bibliotecas de software se gestionará adecuadamente.",
    specialist: "Restringir el acceso a repositorios Git por rol, exigir MFA y llaves SSH/GPG firmadas, bloquear commits directos a ramas productivas (Branch Protection Rules), exigir revisión por pares (Pull Requests) y auditar clonaciones o descargas del repositorio.",
    executive: "Protege el código fuente de las aplicaciones de la empresa controlando estrictamente quién puede leerlo, modificarlo o aprobar cambios."
  },
  {
    code: "8.5",
    domain: "8",
    name: "Autenticación segura",
    isNew2022: false,
    official: "Las tecnologías y procedimientos de autenticación segura se implementarán sobre la base de las restricciones de acceso a la información y la política de control de acceso específica del tema.",
    specialist: "Desplegar Autenticación Multifactor (MFA) obligatoria —preferentemente resistente al phishing (FIDO2/WebAuthn)—, Single Sign-On (SSO), políticas de Acceso Condicional (validación de dispositivo, ubicación y riesgo de sesión) y bloqueo ante ataques de fuerza bruta.",
    executive: "Exige mecanismos robustos de verificación de identidad, como el doble factor de autenticación (MFA), antes de permitir el ingreso al correo, VPN o sistemas empresariales."
  },
  {
    code: "8.6",
    domain: "8",
    name: "Gestión de la capacidad",
    isNew2022: false,
    official: "El uso de los recursos se supervisará y ajustará en función de las necesidades de capacidad actuales y previstas.",
    specialist: "Implementar monitoreo continuo con umbrales de alerta sobre consumo de CPU, memoria, almacenamiento, IOPS, ancho de banda y cuotas de servicios cloud, junto con proyecciones de crecimiento para garantizar la disponibilidad.",
    executive: "Supervisa el consumo y crecimiento de los servidores, almacenamiento y enlaces para prevenir caídas del servicio por saturación de capacidad."
  },
  {
    code: "8.7",
    domain: "8",
    name: "Protección contra malware",
    isNew2022: false,
    official: "La protección contra el malware se implementará y estará respaldada por un conocimiento adecuado del usuario.",
    specialist: "Desplegar agentes EDR/XDR gestionados centralmente con protección contra manipulación (Tamper Protection), análisis conductual, filtrado de correo (SPF/DKIM/DMARC + sandboxing de adjuntos) y políticas de control de aplicaciones.",
    executive: "Combina herramientas avanzadas de detección contra código malicioso (ransomware, virus, troyanos) en todos los equipos y servidores con la capacitación preventiva de los usuarios."
  },
  {
    code: "8.8",
    domain: "8",
    name: "Gestión de vulnerabilidades técnicas",
    isNew2022: false,
    official: "Se obtendrá información sobre las vulnerabilidades técnicas de los sistemas de información en uso, se evaluará la exposición de la organización a dichas vulnerabilidades y se tomarán las medidas apropiadas.",
    specialist: "Ejecutar un ciclo continuo de gestión de vulnerabilidades: escaneos autenticados periódicos (internos y perimetrales), cruce con fuentes de inteligencia (CVE / CVSS / CISA KEV), definición de SLAs de parcheo por severidad (ej. Críticas < 48h, Altas < 15 días) y aplicación de controles compensatorios (WAF/IPS) cuando el parche no pueda aplicarse de inmediato.",
    executive: "Identifica de manera proactiva las fallas de seguridad en el software y equipos de la empresa y establece plazos obligatorios para instalar las actualizaciones según su criticidad."
  },
  {
    code: "8.9",
    domain: "8",
    name: "Gestión de la configuración",
    isNew2022: true,
    official: "Se establecerán, documentarán, aplicarán, supervisarán y revisarán las configuraciones, incluidas las configuraciones de seguridad, de hardware, software, servicios y redes.",
    specialist: "Control nuevo en 2022. Establecer líneas base de configuración segura (Hardening Baselines basadas en CIS Benchmarks), automatizar su despliegue (GPO, Ansible, Terraform) y monitorear desviaciones de configuración (Configuration Drift).",
    executive: "Estandariza la configuración segura de todos los servidores, equipos y servicios en la nube para evitar brechas causadas por ajustes predeterminados o errores manuales."
  },
  {
    code: "8.10",
    domain: "8",
    name: "Eliminación de información",
    isNew2022: true,
    official: "La información almacenada en sistemas de información, dispositivos o en cualquier otro medio de almacenamiento se eliminará cuando ya no sea necesaria.",
    specialist: "Control nuevo en 2022. Configurar políticas automatizadas de retención y purgado seguro de datos en bases de datos, repositorios documentales, buzones de correo y entornos temporales una vez cumplido el plazo legal u operativo, minimizando la superficie de exposición ante brechas.",
    executive: "Elimina de forma segura y programada los datos e historiales que ya cumplieron su finalidad legal y comercial, reduciendo el volumen de información expuesta ante un eventual incidente."
  },
  {
    code: "8.11",
    domain: "8",
    name: "Enmascaramiento de datos",
    isNew2022: true,
    official: "El enmascaramiento de datos se utilizará de acuerdo con la política específica del tema de la organización sobre control de acceso y otras políticas específicas de temas relacionados, y los requisitos comerciales, teniendo en cuenta la legislación aplicable.",
    specialist: "Control nuevo en 2022. Aplicar técnicas de enmascaramiento estático o dinámico, ofuscación, tokenización o seudonimización sobre datos personales (PII) y financieros en vistas de atención al cliente, reportes analíticos y ambientes no productivos.",
    executive: "Oculta o anonimiza parcialmente los datos sensibles en pantallas, reportes o consultas cuando el usuario no necesita ver el dato completo para realizar su labor."
  },
  {
    code: "8.12",
    domain: "8",
    name: "Prevención de fuga de datos",
    isNew2022: true,
    official: "Se aplicarán medidas de prevención de fuga de datos a los sistemas, redes y cualquier otro dispositivo que procese, almacene o transmita información sensible.",
    specialist: "Control nuevo en 2022. Implementar políticas y reglas de Data Loss Prevention (DLP) en correo, endpoints y nube (CASB) para detectar y bloquear la exfiltración de datos clasificados, exportaciones masivas de CRM/ERP o carga de información confidencial en servicios externos no autorizados.",
    executive: "Detecta y bloquea el envío o descarga no autorizada de información confidencial (como bases de clientes, contratos o secretos comerciales) hacia fuera de la organización."
  },
  {
    code: "8.13",
    domain: "8",
    name: "Copia de seguridad de la información",
    isNew2022: false,
    official: "Las copias de seguridad de la información, el software y los sistemas se mantendrán y probarán periódicamente de acuerdo con la política acordada sobre copias de seguridad.",
    specialist: "Implementar arquitectura de respaldo bajo la regla 3-2-1-1-0 (incluyendo copia inmutable/air-gapped contra ransomware), cifrado AES-256 de respaldos, monitoreo diario de jobs y ejecución documentada de pruebas periódicas de restauración completa.",
    executive: "Garantiza que la información y sistemas críticos cuenten con copias de seguridad automáticas, protegidas contra borrado malicioso y probadas periódicamente para asegurar su recuperación."
  },
  {
    code: "8.14",
    domain: "8",
    name: "Redundancia de instalaciones de procesamiento de información",
    isNew2022: false,
    official: "Las instalaciones de tratamiento de la información se implantarán con una redundancia suficiente para cumplir los requisitos de disponibilidad.",
    specialist: "Diseñar arquitecturas sin punto único de fallo (SPOF) para activos críticos: clústeres de alta disponibilidad, balanceo de carga, replicación multi-zona en nube y conmutación por error (Failover) probada.",
    executive: "Implementa componentes y servidores duplicados en los sistemas esenciales para que, si falla un equipo, otro asuma la carga automáticamente sin interrumpir el servicio."
  },
  {
    code: "8.15",
    domain: "8",
    name: "Registro",
    isNew2022: false,
    official: "Se producirán, almacenarán, protegerán y analizarán registros que registren actividades, excepciones, fallos y otros eventos relevantes.",
    specialist: "Habilitar generación de logs de auditoría en sistemas operativos, bases de datos, aplicaciones, directorios de identidad y equipos de red (registrando usuario, fecha/hora, origen, acción y resultado) y centralizarlos en un repositorio protegido contra alteración o borrado.",
    executive: "Registra y resguarda la bitácora técnica de accesos y acciones relevantes en los sistemas para permitir auditorías e investigaciones en caso de incidente."
  },
  {
    code: "8.16",
    domain: "8",
    name: "Actividades de supervisión",
    isNew2022: true,
    official: "Se supervisarán las redes, los sistemas y las aplicaciones para detectar comportamientos anómalos y se tomarán las medidas adecuadas para evaluar posibles incidentes de seguridad de la información.",
    specialist: "Control nuevo en 2022. Operar monitoreo activo sobre los logs recolectados (mediante SIEM, SOC interno/gestionado, EDR y alertas de comportamiento UEBA) estableciendo casos de uso de correlación para detectar accesos anómalos, escalada de privilegios o exfiltración en tiempo real.",
    executive: "Supervisa activamente el comportamiento de las redes y sistemas mediante alertas tempranas para detectar actividades sospechosas antes de que se conviertan en un incidente grave."
  },
  {
    code: "8.17",
    domain: "8",
    name: "Sincronización del reloj",
    isNew2022: false,
    official: "Los relojes de los sistemas de procesamiento de información utilizados por la organización deben sincronizarse con las fuentes de tiempo aprobadas.",
    specialist: "Configurar todos los servidores, equipos de red y endpoints para sincronizar su reloj mediante protocolo NTP autenticado contra una fuente horaria oficial única, garantizando la correlación exacta de eventos en el SIEM y la validez forense.",
    executive: "Mantiene todos los sistemas sincronizados con la misma hora oficial para poder reconstruir con exactitud la secuencia de cualquier evento o transacción."
  },
  {
    code: "8.18",
    domain: "8",
    name: "Uso de programas de utilidad privilegiados",
    isNew2022: false,
    official: "El uso de programas de utilidad que puedan ser capaces de anular los controles del sistema y de la aplicación debe restringirse y controlarse estrictamente.",
    specialist: "Bloquear o restringir herramientas administrativas de bajo nivel, analizadores de tráfico, scripts de ejecución remota (PowerShell no firmado, PsExec) y consolas directas de base de datos, auditando cada invocación autorizada.",
    executive: "Restringe y audita el uso de herramientas técnicas avanzadas que tienen capacidad de modificar o saltar controles de los sistemas."
  },
  {
    code: "8.19",
    domain: "8",
    name: "Instalación de software en sistemas operativos",
    isNew2022: false,
    official: "Se implementarán procedimientos y medidas para administrar de forma segura la instalación de software en los sistemas operativos.",
    specialist: "Restringir la instalación de software en servidores y estaciones únicamente a personal o sistemas de despliegue autorizados, mantener una lista blanca de aplicaciones aprobadas (Application Control) y validar la procedencia e integridad de los paquetes.",
    executive: "Impide que los usuarios instalen programas por cuenta propia en los equipos de la empresa, permitiendo únicamente el software validado y autorizado por TI."
  },
  {
    code: "8.20",
    domain: "8",
    name: "Seguridad de redes",
    isNew2022: false,
    official: "Las redes y los dispositivos de red deben estar protegidos, gestionados y controlados para proteger la información en los sistemas y aplicaciones.",
    specialist: "Asegurar la infraestructura de red: endurecimiento de routers/switches/firewalls, deshabilitación de protocolos texto plano (Telnet, HTTP, SNMPv1/v2), autenticación 802.1X o WPA3-Enterprise en redes inalámbricas y gestión fuera de banda (Out-of-Band).",
    executive: "Protege los equipos y conexiones de red de la empresa (cableadas e inalámbricas) contra accesos no autorizados o interceptación de comunicaciones."
  },
  {
    code: "8.21",
    domain: "8",
    name: "Seguridad de los servicios de red",
    isNew2022: false,
    official: "Se identificarán, aplicarán y supervisarán los mecanismos de seguridad, los niveles de servicio y los requisitos de servicio de los servicios de red.",
    specialist: "Definir y auditar los parámetros técnicos de seguridad y disponibilidad exigidos a proveedores de enlaces, DNS, CDN, WAF y VPN (mitigación DDoS, tiempos de respuesta, cifrado de enlaces y redundancia).",
    executive: "Exige y supervisa que los servicios de telecomunicaciones e internet contratados cuenten con medidas de seguridad y disponibilidad garantizadas."
  },
  {
    code: "8.22",
    domain: "8",
    name: "Segregación de redes",
    isNew2022: false,
    official: "Los grupos de servicios de información, usuarios y sistemas de información se separarán en las redes de la organización.",
    specialist: "Segmentar la arquitectura de red (VLANs, subredes, VPCs y firewalls internos) aislando la red de invitados, red corporativa de usuarios, red de servidores productivos, entornos de desarrollo, administración e IoT/CCTV, aplicando filtrado de tráfico Este-Oeste.",
    executive: "Divide la red de la empresa en sectores separados para que, si un equipo de oficina o de visitas se ve comprometido, el atacante no pueda saltar hacia los servidores centrales."
  },
  {
    code: "8.23",
    domain: "8",
    name: "Filtrado web",
    isNew2022: true,
    official: "El acceso a sitios web externos se gestionará para reducir la exposición a contenidos maliciosos.",
    specialist: "Control nuevo en 2022. Implementar filtrado DNS seguro / Secure Web Gateway (SWG) tanto en red corporativa como en agentes de trabajo remoto para bloquear categorizaciones riesgosas, dominios recién registrados (NRD), servidores de comando y control (C2) y sitios de phishing.",
    executive: "Bloquea de forma preventiva el acceso desde los equipos de la empresa hacia sitios web fraudulentos, de descarga de malware o riesgosos."
  },
  {
    code: "8.24",
    domain: "8",
    name: "Uso de criptografía",
    isNew2022: false,
    official: "Se definirán y aplicarán normas para el uso eficaz de la criptografía, incluida la gestión de claves criptográficas.",
    specialist: "Documentar y aplicar la Política Criptográfica: algoritmos y longitudes mínimas aprobadas (ej. AES-256, RSA-2048+/ECC, SHA-256+, TLS 1.2/1.3), prohibición de algoritmos obsoletos y gestión del ciclo de vida de llaves y certificados (KMS / HSM / rotación y revocación).",
    executive: "Regula el uso de cifrado para proteger la información confidencial almacenada o transmitida, asegurando la custodia segura de las llaves digitales."
  },
  {
    code: "8.25",
    domain: "8",
    name: "Ciclo de vida de desarrollo seguro",
    isNew2022: false,
    official: "Se establecerán y aplicarán normas para el desarrollo seguro de programas informáticos y sistemas.",
    specialist: "Implementar un ciclo SSDLC / DevSecOps formal que integre modelado de amenazas en el diseño, análisis estático (SAST), análisis de composición de software (SCA), análisis dinámico (DAST) y revisión de seguridad en el pipeline CI/CD.",
    executive: "Integra controles y revisiones de seguridad en todas las etapas de creación o modificación del software de la empresa, desde su diseño hasta su puesta en marcha."
  },
  {
    code: "8.26",
    domain: "8",
    name: "Requisitos de seguridad de las aplicaciones",
    isNew2022: false,
    official: "Los requisitos de seguridad de la información se identificarán, especificarán y aprobarán al desarrollar o adquirir aplicaciones.",
    specialist: "Definir historias de usuario y requisitos no funcionales de seguridad (autenticación, control de sesión, autorización, cifrado, validación de entradas, manejo de errores y auditoría, basados en OWASP ASVS) tanto para desarrollos internos como para adquisiciones de software.",
    executive: "Exige definir qué medidas de seguridad debe cumplir cualquier aplicación nueva antes de comenzar a programarla o antes de comprarla a un proveedor."
  },
  {
    code: "8.27",
    domain: "8",
    name: "Arquitectura de sistemas seguros y principios de ingeniería",
    isNew2022: false,
    official: "Los principios para la ingeniería de sistemas seguros se establecerán, documentarán, mantendrán y aplicarán a cualquier actividad de desarrollo de sistemas de información.",
    specialist: "Adoptar principios documentados de ingeniería segura: Seguridad por Diseño (Security by Design), Configuración Segura por Defecto (Secure by Default), Defensa en Profundidad, Mínimo Privilegio, Fallo Seguro (Fail-Safe) y Zero Trust.",
    executive: "Establece los estándares de arquitectura para que los sistemas tecnológicos de la empresa se construyan sobre bases sólidas y resistentes a fallos."
  },
  {
    code: "8.28",
    domain: "8",
    name: "Codificación segura",
    isNew2022: true,
    official: "Los principios de codificación segura se aplicarán al desarrollo de software.",
    specialist: "Control nuevo en 2022. Exigir estándares de programación segura (mitigación de OWASP Top 10 / CWE Top 25), parametrización de consultas, sanitización de entradas, prohibición de credenciales embebidas en código (Secret Scanning en Git) y uso de librerías actualizadas.",
    executive: "Asegura que los programadores apliquen buenas prácticas de escritura de código para evitar errores técnicos que puedan ser explotados por atacantes."
  },
  {
    code: "8.29",
    domain: "8",
    name: "Pruebas de seguridad en desarrollo y aceptación",
    isNew2022: false,
    official: "Los procesos de pruebas de seguridad se definirán y aplicarán en el ciclo de vida del desarrollo.",
    specialist: "Ejecutar pruebas de seguridad obligatorias previas al paso a producción (escaneo SAST/DAST/SCA sin hallazgos críticos ni altos abiertos, y pruebas de penetración en cambios mayores), documentando el criterio de aceptación de seguridad.",
    executive: "Verifica mediante pruebas técnicas que las aplicaciones nuevas o actualizadas no contengan fallas de seguridad antes de liberarlas a los usuarios o clientes."
  },
  {
    code: "8.30",
    domain: "8",
    name: "Desarrollo externalizado",
    isNew2022: false,
    official: "La organización dirigirá, supervisará y revisará las actividades relacionadas con el desarrollo de sistemas subcontratados.",
    specialist: "Exigir contractualmente a las fábricas de software o desarrolladores externos el cumplimiento de los estándares de codificación segura de la empresa, entrega de reportes SAST/DAST limpios, transferencia de código fuente sin puertas traseras y validación técnica antes de la recepción.",
    executive: "Supervisa y audita la seguridad del software desarrollado por empresas o programadores externos antes de recibirlo e integrarlo a la operación."
  },
  {
    code: "8.31",
    domain: "8",
    name: "Separación de entornos de desarrollo, prueba y producción",
    isNew2022: false,
    official: "Los entornos de desarrollo, ensayo y producción deberán estar separados y protegidos.",
    specialist: "Aislar a nivel de red, cuentas de acceso y credenciales los ambientes de Desarrollo, QA/Staging y Producción, impidiendo que código no probado o credenciales de prueba interactúen con datos o servicios productivos.",
    executive: "Mantiene estrictamente separados los ambientes de prueba y programación de los sistemas reales que utilizan los clientes y la operación diaria."
  },
  {
    code: "8.32",
    domain: "8",
    name: "Gestión del cambio",
    isNew2022: false,
    official: "Los cambios en las instalaciones de tratamiento de la información y los sistemas de información estarán sujetos a procedimientos de gestión de cambios.",
    specialist: "Formalizar el procedimiento de Control de Cambios (CAB / RFC): registro del cambio, análisis de impacto técnico y de seguridad, pruebas previas, ventana programada, plan de reversión (Rollback) y aprobación formal antes de aplicar en producción.",
    executive: "Controla que cualquier modificación en servidores, redes o sistemas sea evaluada, probada y autorizada previamente para evitar caídas operativas o brechas accidentales."
  },
  {
    code: "8.33",
    domain: "8",
    name: "Información de la prueba",
    isNew2022: false,
    official: "La información del ensayo se seleccionará, protegerá y gestionará adecuadamente.",
    specialist: "Prohibir el volcado directo de bases de datos productivas con información personal (PII) o confidencial hacia entornos de Desarrollo o QA; utilizar generación de datos sintéticos o procesos automatizados de anonimización/enmascaramiento irreversible.",
    executive: "Prohíbe usar datos reales de clientes o empleados en ambientes de prueba sin antes anonimizarlos, evitando filtraciones en entornos menos restringidos."
  },
  {
    code: "8.34",
    domain: "8",
    name: "Protección de los sistemas de información durante las pruebas de auditoría",
    isNew2022: false,
    official: "Las pruebas de auditoría y otras actividades de aseguramiento que impliquen la evaluación de los sistemas operativos se planificarán y acordarán entre el evaluador y la dirección apropiada.",
    specialist: "Definir reglas de enfrentamiento (Rules of Engagement) para auditorías técnicas y pentesting, otorgar accesos nominativos de solo lectura con expiración automática para auditores y supervisar que las pruebas no afecten la disponibilidad productiva.",
    executive: "Planifica y supervisa las pruebas de auditoría o revisiones técnicas para que se realicen de forma controlada sin afectar la continuidad del negocio."
  }
];
