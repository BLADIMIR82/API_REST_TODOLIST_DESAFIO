# API REST de Tareas - Diario de Desarrollo con IA

## 📋 Descripción del Proyecto

API REST desarrollada con Node.js y Express.js para la gestión de tareas (CRUD básico). Esta API permite realizar operaciones completas de creación, lectura, actualización y eliminación sobre una entidad "Tarea" con los siguientes campos:

- **id**: Identificador único (generado automáticamente)
- **title**: Título de la tarea (requerido)
- **description**: Descripción de la tarea (opcional)
- **completed**: Estado de completado (booleano, por defecto `false`)

### Endpoints Implementados

- `POST /tasks` - Crear una nueva tarea
- `GET /tasks` - Obtener todas las tareas
- `GET /tasks/:id` - Obtener una tarea por su ID
- `PUT /tasks/:id` - Actualizar una tarea por su ID
- `DELETE /tasks/:id` - Eliminar una tarea por su ID

## 🚀 Instrucciones de Instalación y Ejecución

### Prerrequisitos

- Node.js (versión 14 o superior)
- npm (incluido con Node.js)

### Pasos para Ejecutar el Proyecto

1. **Clonar o descargar el repositorio**
   ```bash
   git clone <url-del-repositorio>
   cd API_REST
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Ejecutar el servidor**
   ```bash
   npm start
   ```

   El servidor se ejecutará en `http://localhost:3000` por defecto.

4. **Cambiar el puerto (opcional)**
   ```bash
   PORT=8080 npm start
   ```

### Estructura del Proyecto

```
API_REST/
├── models/
│   └── taskModel.js          # Modelo de datos (almacenamiento en memoria)
├── controllers/
│   └── tasksController.js    # Lógica de negocio y controladores
├── routes/
│   └── tasksRoutes.js        # Definición de rutas
├── server.js                 # Servidor principal
├── package.json              # Configuración del proyecto
├── .gitignore                # Archivos ignorados por Git
└── README.md                 # Este archivo
```

## 🤖 Herramientas y Modelos Utilizados

### Herramienta de IA
**Cursor** - Editor de código con asistencia de IA integrada

### Modelo de IA
**Auto (Agent Router)** - Modelo de IA desarrollado por Cursor que actúa como asistente de programación

### Tecnologías del Proyecto
- **Node.js**: Entorno de ejecución de JavaScript
- **Express.js**: Framework web para Node.js (versión 4.18.2)
- **JavaScript (ES6+)**: Lenguaje de programación

## 💬 Proceso de Interacción con la IA

### Ejemplo de Prompt 1: Creación Inicial

**Prompt utilizado:**
```
CREA CON JavaScript (Node.js con Express.js) 3. Requisitos de la API (CRUD Básico)

La API debe gestionar una entidad "Tarea" con los siguientes campos (mínimo):
id (único)
title (texto)
description (texto)
completed (booleano)

Endpoints requeridos:
POST /tasks: Crear una nueva tarea.
GET /tasks: Obtener todas las tareas.
GET /tasks/:id: Obtener una tarea por su ID.
PUT /tasks/:id: Actualizar una tarea por su ID.
DELETE /tasks/:id: Eliminar una tarea por su ID.
```

**Análisis del Prompt:**
- ✅ **Tarea clara**: Crear una API REST con CRUD completo
- ✅ **Contexto específico**: Tecnología (Node.js/Express), entidad (Tarea), campos requeridos
- ✅ **Formato estructurado**: Lista de endpoints con métodos HTTP específicos
- ✅ **Rol implícito**: Desarrollador creando una API desde cero

**Resultado:** El prompt fue muy efectivo porque especificaba exactamente qué se necesitaba. La IA generó un código funcional completo con todos los endpoints solicitados en un solo archivo.

---

### Ejemplo de Prompt 2: Refactorización y Documentación

**Prompt utilizado:**
```
refactoriza y has una documentaciiion del codigo
```

**Análisis del Prompt:**
- ✅ **Tarea clara**: Refactorizar y documentar
- ⚠️ **Contexto limitado**: No especificaba qué tipo de refactorización o documentación
- ✅ **Rol implícito**: Mantenimiento y mejora de código existente

**Resultado:** Aunque el prompt era breve, la IA interpretó correctamente que se necesitaba:
1. Separar el código monolítico en una arquitectura MVC (models, controllers, routes)
2. Agregar documentación JSDoc a todas las funciones
3. Crear un README completo

La IA aplicó buenas prácticas automáticamente sin necesidad de especificarlas, lo que demuestra su capacidad de inferencia.

---

### Ejemplo de Prompt 3: Documentación Específica

**Prompt utilizado:**
```
has un README.md con lo siguiente Diario de Desarrollo con IA

[Incluyendo todas las secciones específicas solicitadas]
```

**Análisis del Prompt:**
- ✅ **Tarea muy específica**: Crear un README con formato de diario
- ✅ **Contexto completo**: Se proporcionó la estructura exacta del documento
- ✅ **Formato definido**: Se especificaron todas las secciones requeridas
- ✅ **Rol claro**: Documentación de proceso de desarrollo

**Resultado:** Este prompt fue altamente efectivo porque proporcionaba una estructura clara. La IA pudo generar contenido relevante basándose en el historial de interacciones previas.

---

## 🎯 Reflexión sobre la Utilidad de la IA

### Partes donde la IA fue más útil:

1. **Generación de estructura inicial**: La IA creó rápidamente todos los endpoints CRUD en un solo archivo, ahorrando tiempo significativo en la fase inicial del desarrollo.

2. **Refactorización arquitectónica**: Al solicitar refactorización, la IA automáticamente:
   - Identificó la necesidad de separar responsabilidades
   - Creó una estructura MVC apropiada
   - Mantuvo la funcionalidad existente mientras mejoraba la organización

3. **Documentación técnica**: La IA generó:
   - Comentarios JSDoc completos y consistentes
   - Documentación de tipos y parámetros
   - Un README profesional con ejemplos de uso

4. **Validaciones y manejo de errores**: La IA mejoró el código original agregando:
   - Validaciones más robustas
   - Manejo de errores centralizado
   - Mensajes de error descriptivos

5. **Mejores prácticas**: La IA aplicó automáticamente:
   - Separación de concerns
   - Middleware apropiado
   - Estructura de carpetas estándar

### Partes donde requirió más intervención manual:

- **Ajustes de formato**: Algunos detalles de formato del README requirieron revisión
- **Validación de requisitos**: Fue necesario verificar que todos los endpoints cumplieran exactamente con los requisitos

## 🐛 Manejo de "Alucinaciones"

### Experiencias durante el desarrollo:

1. **No se experimentaron alucinaciones significativas**: La IA mantuvo coherencia en:
   - Uso correcto de Express.js
   - Sintaxis de JavaScript/Node.js
   - Estructura de archivos y módulos

2. **Contexto mantenido correctamente**: A lo largo de múltiples interacciones, la IA:
   - Recordó la estructura del proyecto
   - Mantuvo consistencia en los nombres de archivos y funciones
   - Preservó la funcionalidad existente durante refactorizaciones

3. **Correcciones menores necesarias**:
   - Algunos detalles de formato en documentación (fácilmente corregibles)
   - Verificación manual de que todos los endpoints funcionaban correctamente

4. **Prevención de problemas**:
   - La IA sugirió usar `.gitignore` apropiado desde el inicio
   - Incluyó manejo de errores proactivamente
   - Agregó validaciones sin que se solicitaran explícitamente

### Lecciones aprendidas sobre alucinaciones:

- **Verificar siempre el código generado**: Aunque la IA fue precisa, es importante revisar el código antes de usarlo en producción
- **Probar los endpoints**: La validación manual asegura que todo funcione como se espera
- **Contexto claro ayuda**: Proporcionar contexto específico reduce la probabilidad de errores

## 📝 Conclusiones Personales

### Experiencia General

Trabajar con IA como asistente de programación fue una experiencia muy positiva. La capacidad de generar código funcional rápidamente aceleró significativamente el desarrollo, especialmente en tareas repetitivas como crear endpoints CRUD.

### Aprendizajes sobre Prompt Engineering

1. **Especificidad es clave**: 
   - Prompts detallados con requisitos claros producen mejores resultados
   - Incluir ejemplos y estructura esperada ayuda a la IA a entender mejor

2. **Contexto importa**:
   - La IA aprovecha el contexto de conversaciones previas
   - Mantener el contexto activo permite iteraciones más eficientes

3. **Iteración mejora resultados**:
   - Empezar con código básico y luego refinar funciona bien
   - La IA puede mejorar código existente cuando se le pide específicamente

4. **Balance entre detalle y flexibilidad**:
   - Demasiado detalle puede limitar la creatividad de la IA
   - Muy poco detalle puede llevar a resultados genéricos
   - El punto óptimo es proporcionar estructura pero permitir que la IA aplique mejores prácticas

5. **La IA como colaborador, no reemplazo**:
   - La IA es excelente para generar código inicial y refactorizar
   - La revisión humana sigue siendo esencial para asegurar calidad
   - La combinación de IA + revisión humana produce los mejores resultados

### Recomendaciones para Futuros Proyectos

- **Usar la IA para scaffolding inicial**: Generar estructura base rápidamente
- **Iterar con prompts específicos**: Solicitar mejoras específicas en lugar de cambios generales
- **Aprovechar la documentación automática**: La IA puede generar documentación consistente
- **Mantener el contexto**: Continuar conversaciones en lugar de empezar nuevas para mejor coherencia

### Reflexión Final

La integración de IA en el flujo de desarrollo no solo acelera la codificación, sino que también ayuda a mantener estándares de calidad y mejores prácticas. La clave está en saber cuándo confiar en la IA y cuándo aplicar juicio humano, creando una sinergia que mejora tanto la velocidad como la calidad del código producido.

---

## 📚 Recursos Adicionales

### Documentación de Express.js
- [Express.js Official Documentation](https://expressjs.com/)

### Ejemplos de Uso de la API

**Crear una tarea:**
```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Mi tarea", "description": "Descripción", "completed": false}'
```

**Obtener todas las tareas:**
```bash
curl http://localhost:3000/tasks
```

**Actualizar una tarea:**
```bash
curl -X PUT http://localhost:3000/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'
```

**Eliminar una tarea:**
```bash
curl -X DELETE http://localhost:3000/tasks/1
```

---

## 📄 Licencia

ISC

---

Reflexión: Lo que aprendí usando IA
Trabajar con la IA en este proyecto cambió mi forma de ver la programación. Al principio pensaba que la IA haría todo sola, pero me di cuenta de que yo sigo siendo necesario.

Lo que aprendí:

Ser específico es clave: Si solo digo "haz un código", la respuesta es floja. Si le explico el contexto (ej: "usa un array, no uses base de datos"), el código es mucho mejor.

Es una conversación, no magia: Rara vez sale perfecto a la primera. Aprendí a no frustrarme y a pedirle correcciones: "Mejora esto", "Explícame aquello" o "¿Ves algún error?".
