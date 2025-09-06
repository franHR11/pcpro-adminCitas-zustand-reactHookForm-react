# 🏥 PCPro - Sistema de Administración de Pacientes Veterinarios

> **Sistema moderno de gestión veterinaria desarrollado con React, TypeScript y las mejores prácticas de desarrollo frontend**

---

## 📌 DESCRIPCIÓN DEL PROYECTO

**PCPro Admin Citas** es una aplicación web moderna diseñada para **clínicas veterinarias** que necesitan gestionar de manera eficiente el registro, seguimiento y administración de sus pacientes. 

Este sistema permite a los profesionales veterinarios mantener un control detallado de:
- 📋 **Registro completo de pacientes** (nombre, cuidador, contacto, síntomas)
- 📅 **Gestión de citas y fechas** de consulta
- ✏️ **Edición y actualización** de información en tiempo real
- 🗑️ **Eliminación segura** de registros
- 💾 **Persistencia de datos** en el navegador

**Dirigido a:** Veterinarios, clínicas veterinarias, hospitales de animales y profesionales de la salud animal que buscan digitalizar y optimizar su gestión de pacientes.

---

## ✨ CARACTERÍSTICAS DESTACADAS

- 🎨 **Interfaz moderna y responsive** - Diseño adaptable a cualquier dispositivo
- ⚡ **Rendimiento optimizado** - Carga rápida y navegación fluida
- 🔄 **Estado global centralizado** - Gestión eficiente con Zustand
- 📝 **Formularios validados** - Control de errores con React Hook Form
- 💾 **Persistencia automática** - Los datos se guardan automáticamente
- 🎯 **Experiencia de usuario intuitiva** - Interfaz fácil de usar
- 🔔 **Notificaciones en tiempo real** - Feedback inmediato de acciones
- 📱 **Totalmente responsive** - Funciona perfectamente en móviles y tablets
- 🛡️ **Tipado estricto** - Desarrollo seguro con TypeScript
- 🎨 **Diseño profesional** - Estilizado con Tailwind CSS

---

## ⚙️ FUNCIONALIDADES

### 🏥 **Gestión de Pacientes**
- **Registro de nuevos pacientes** con información completa
- **Edición de datos existentes** con formulario pre-rellenado
- **Eliminación segura** de registros de pacientes
- **Visualización en lista** de todos los pacientes registrados

### 📋 **Campos de Información**
- **Nombre del paciente** (mascota)
- **Nombre del cuidador** (propietario)
- **Teléfono de contacto**
- **Email de contacto**
- **Fecha de la cita**
- **Síntomas y observaciones**

### 🔄 **Funcionalidades Técnicas**
- **Estado global** gestionado con Zustand
- **Persistencia local** - Los datos se mantienen al recargar
- **Validación de formularios** con React Hook Form
- **Notificaciones toast** para feedback del usuario
- **Identificadores únicos** generados con UUID
- **Interfaz responsive** con Tailwind CSS

---

## 🔧 TECNOLOGÍAS UTILIZADAS

### **Frontend Core**
- ⚛️ **React 19.1.1** - Biblioteca principal de UI
- 🧩 **TypeScript 5.8.3** - Tipado estático y desarrollo seguro
- ⚡ **Vite 7.1.2** - Build tool y servidor de desarrollo

### **Gestión de Estado y Formularios**
- 🐻 **Zustand 5.0.8** - Gestión de estado global ligera
- 📝 **React Hook Form 7.62.0** - Manejo eficiente de formularios
- 🔔 **React Toastify 11.0.5** - Notificaciones elegantes

### **Estilos y UI**
- 🎨 **Tailwind CSS 4.1.13** - Framework de CSS utilitario
- 📱 **Diseño responsive** - Adaptable a todos los dispositivos

### **Herramientas de Desarrollo**
- 🔍 **ESLint 9.33.0** - Linting y calidad de código
- 🛠️ **SWC** - Compilador rápido para React
- 🆔 **UUID 12.0.0** - Generación de identificadores únicos

---

## 📁 ESTRUCTURA DEL PROYECTO

```
pcpro-adminCitas-zustand-reactHookForm-react/
├── 📁 src/
│   ├── 📄 App.tsx                 # Componente principal de la aplicación
│   ├── 📄 main.tsx               # Punto de entrada de React
│   ├── 📄 store.ts               # Store global con Zustand
│   ├── 📄 index.css              # Estilos globales
│   ├── 📁 components/            # Componentes reutilizables
│   │   ├── 📄 PatientForm.tsx    # Formulario de pacientes
│   │   ├── 📄 PatientList.tsx    # Lista de pacientes
│   │   ├── 📄 PatientDetail.tsx  # Detalle individual de paciente
│   │   └── 📄 Error.tsx          # Componente de errores
│   └── 📁 types/                 # Definiciones de TypeScript
│       └── 📄 index.ts           # Tipos de datos principales
├── 📁 public/                    # Archivos estáticos
├── 📁 docs/                      # Documentación del proyecto
├── 📄 package.json              # Dependencias y scripts
├── 📄 vite.config.ts            # Configuración de Vite
├── 📄 tsconfig.json             # Configuración de TypeScript
└── 📄 index.html                # Template HTML principal
```

---

## 🚀 INSTRUCCIONES DE USO

### **📦 Instalación de Dependencias**
```bash
npm install
```

### **⚙️ Configuración del Entorno**
No se requieren variables de entorno adicionales. El proyecto funciona out-of-the-box.

### **🔥 Levantar el Entorno de Desarrollo**
```bash
npm run dev
```
La aplicación estará disponible en: `http://localhost:5173`

### **🏗️ Construir para Producción**
```bash
npm run build
```

### **👀 Vista Previa de Producción**
```bash
npm run preview
```

### **🔍 Linting del Código**
```bash
npm run lint
```

---

## 🧪 EJEMPLOS DE USO

### **Agregar un Nuevo Paciente**
1. Completa el formulario con los datos del paciente
2. Haz clic en "Registrar Paciente"
3. El paciente aparecerá automáticamente en la lista
4. Recibirás una notificación de confirmación

### **Editar un Paciente Existente**
1. En la lista de pacientes, haz clic en "Editar"
2. El formulario se pre-rellenará con los datos actuales
3. Modifica los campos necesarios
4. Haz clic en "Guardar Cambios"

### **Eliminar un Paciente**
1. En la lista de pacientes, haz clic en "Eliminar"
2. El paciente se eliminará inmediatamente
3. Recibirás una notificación de confirmación

---

## 📞 Soporte y Contacto

### 🆘 Obtener Ayuda
Si necesitas soporte técnico, tienes alguna pregunta o quieres solicitar nuevas funcionalidades, no dudes en contactarnos.

### 📅 Año: 2025
### 📨 Autor: Francisco José Herreros (franHR)
### 📧 Email: desarrollo@pcprogramacion.es
### 🌐 Web: [https://www.pcprogramacion.es](https://www.pcprogramacion.es)
### 💼 LinkedIn: Francisco José Herreros

---

## 🖼️ Imágenes del Proyecto

*Próximamente se añadirán capturas de pantalla de la interfaz de usuario*

---

## 🛡️ LICENCIA

### **Español**
Copyright (c) 2025 Francisco José Herreros (franHR) / PCProgramación

Todos los derechos reservados.

Este software es propiedad de Francisco José Herreros (franHR), desarrollador de PCProgramación ([https://www.pcprogramacion.es](https://www.pcprogramacion.es)). No está permitido copiar, modificar, distribuir o utilizar este código, ni total ni parcialmente, sin una autorización expresa y por escrito del autor.

El acceso a este repositorio tiene únicamente fines de revisión, auditoría o demostración, y no implica la cesión de ningún derecho de uso o explotación.

Para solicitar una licencia o permiso de uso, contacta con: desarrollo@pcprogramacion.es

### **English**
Copyright (c) 2025 Francisco José Herreros (franHR) / PCProgramación

All rights reserved.

This software is the property of Francisco José Herreros (franHR), developer of PCProgramación ([https://www.pcprogramacion.es](https://www.pcprogramacion.es)). It is not allowed to copy, modify, distribute or use this code, either totally or partially, without express and written authorization from the author.

Access to this repository has only review, audit or demonstration purposes, and does not imply the transfer of any right of use or exploitation.

To request a license or permission to use, contact: desarrollo@pcprogramacion.es

---

## 🔝 HASHTAGS RECOMENDADOS PARA LINKEDIN

```
#React #TypeScript #Zustand #ReactHookForm #TailwindCSS #Vite #Frontend 
#WebDevelopment #Veterinaria #GestionPacientes #JavaScript #PCProgramacion 
#DesarrolloWeb #SoftwareDevelopment #ResponsiveDesign #ModernWeb #Tech
```

---

**⭐ Si este proyecto te resulta útil, no olvides darle una estrella en GitHub y compartirlo en tus redes sociales**

**🚀 Desarrollado con ❤️ por Francisco José Herreros - PCProgramación**
