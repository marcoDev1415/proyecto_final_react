# TechStore - E-commerce React App

Una aplicación de e-commerce moderna desarrollada con React y Firebase, que ofrece una experiencia de compra completa y fluida.

## 🚀 Características Principales

- **Single Page Application (SPA)** con React Router
- **Carrito de compras** con Context API
- **Base de datos en tiempo real** con Firestore
- **Interfaz responsiva** y moderna
- **Gestión de estados** con hooks
- **Navegación fluida** sin recargas de página
- **Experiencia de usuario optimizada** con loaders y mensajes contextuales

## 📋 Funcionalidades

### Catálogo de Productos
- Listado completo de productos
- Filtrado por categorías (Electrónicos, Ropa, Libros)
- Vista detallada de cada producto
- Indicadores de stock disponible

### Carrito de Compras
- Agregar productos con selección de cantidad
- Ver resumen del carrito
- Modificar cantidades
- Eliminar productos
- Cálculo automático de totales

### Proceso de Compra
- Formulario de datos del comprador
- Validación de campos obligatorios
- Generación de orden en Firestore
- Confirmación con ID de orden

### Navegación
- Barra de navegación con enlaces a categorías
- Widget del carrito con contador de productos
- Navegación mediante React Router
- URLs amigables

## 🛠️ Tecnologías Utilizadas

- **React 18** - Framework principal
- **React Router DOM** - Navegación SPA
- **Firebase/Firestore** - Base de datos en la nube
- **Context API** - Gestión de estado global
- **CSS3** - Estilos y diseño responsivo
- **Lucide React** - Iconografía

## 📁 Estructura del Proyecto

```
src/
├── components/
│   ├── NavBar/
│   │   ├── NavBar.js
│   │   ├── NavBar.css
│   │   ├── CartWidget.js
│   │   └── CartWidget.css
│   ├── ItemListContainer/
│   │   ├── ItemListContainer.js
│   │   ├── ItemListContainer.css
│   │   ├── ItemList.js
│   │   ├── ItemList.css
│   │   ├── Item.js
│   │   └── Item.css
│   ├── ItemDetailContainer/
│   │   ├── ItemDetailContainer.js
│   │   ├── ItemDetailContainer.css
│   │   ├── ItemDetail.js
│   │   └── ItemDetail.css
│   ├── Cart/
│   │   ├── Cart.js
│   │   ├── Cart.css
│   │   ├── CartItem.js
│   │   └── CartItem.css
│   ├── CheckoutForm/
│   │   ├── CheckoutForm.js
│   │   └── CheckoutForm.css
│   └── common/
│       ├── ItemCount.js
│       └── ItemCount.css
├── context/
│   └── CartContext.js
├── data/
│   └── products.js
├── firebase/
│   ├── config.js
│   └── initializeData.js
├── services/
│   ├── productService.js
│   ├── orderService.js
│   └── firestoreService.js
├── App.js
├── App.css
└── index.js
```

## 🚀 Instalación y Configuración

### Prerrequisitos
- Node.js (versión 14 o superior)
- npm o yarn
- Cuenta de Firebase

### Pasos de Instalación

1. **Clonar el repositorio**
   ```bash
   git clone [URL-del-repositorio]
   cd proyecto_final_react
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar Firebase**
   - Crear un proyecto en [Firebase Console](https://console.firebase.google.com/)
   - Habilitar Firestore Database
   - Obtener las credenciales de configuración
   - Reemplazar las credenciales en `src/firebase/config.js`

4. **Inicializar datos (opcional)**
   - Descomentar la línea en `src/firebase/initializeData.js`
   - Ejecutar la aplicación una vez para cargar productos de ejemplo

5. **Ejecutar la aplicación**
   ```bash
   npm start
   ```

La aplicación se ejecutará en `http://localhost:3000`

## 🔧 Configuración de Firebase

Para configurar Firebase correctamente:

1. **Crear proyecto Firebase:**
   - Ve a [Firebase Console](https://console.firebase.google.com/)
   - Crea un nuevo proyecto
   - Habilita Firestore Database

2. **Obtener configuración:**
   - En configuración del proyecto > General
   - Scroll hacia abajo hasta "Tus apps"
   - Selecciona "Web" y registra la app
   - Copia la configuración

3. **Actualizar config.js:**
   ```javascript
   const firebaseConfig = {
     apiKey: "tu-api-key",
     authDomain: "tu-proyecto.firebaseapp.com", 
     projectId: "tu-proyecto-id",
     storageBucket: "tu-proyecto.appspot.com",
     messagingSenderId: "123456789",
     appId: "tu-app-id"
   };
   ```

4. **Configurar reglas de Firestore:**
   ```javascript
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /{document=**} {
         allow read, write: if true;
       }
     }
   }
   ```

## 📱 Uso de la Aplicación

### Para Usuarios

1. **Explorar productos:**
   - Navega por el catálogo principal
   - Filtra por categorías usando el menú
   - Haz clic en un producto para ver detalles

2. **Agregar al carrito:**
   - En la vista de detalle, selecciona cantidad
   - Haz clic en "Agregar al Carrito"
   - El widget del carrito mostrará la cantidad

3. **Gestionar carrito:**
   - Haz clic en el icono del carrito
   - Revisa productos agregados
   - Elimina productos si es necesario

4. **Realizar compra:**
   - Desde el carrito, haz clic en "Finalizar Compra"
   - Completa el formulario de datos
   - Confirma la orden
   - Guarda el ID de orden proporcionado

### Para Desarrolladores

- **Agregar productos:** Modifica `src/data/products.js`
- **Personalizar estilos:** Edita los archivos CSS correspondientes
- **Modificar componentes:** Cada componente está en su carpeta específica
- **Actualizar rutas:** Modifica `src/App.js`

## 🎨 Características de Diseño

- **Responsive Design:** Se adapta a móviles y desktop
- **Interfaz Moderna:** Diseño limpio y profesional
- **Feedback Visual:** Loaders, hover effects y transiciones
- **UX Optimizada:** Navegación intuitiva y flujos claros
- **Accesibilidad:** Estructura semántica y contraste adecuado

## 🔄 Estados de la Aplicación

### Componentes Contenedores vs Presentacionales

- **Contenedores:** Manejan lógica y estado (ItemListContainer, ItemDetailContainer)
- **Presentacionales:** Solo renderizado (ItemList, ItemDetail, Item)

### Gestión de Estado

- **Local:** useState para formularios y componentes individuales
- **Global:** Context API para carrito de compras
- **Servidor:** Firestore para persistencia de datos

## 📊 Flujo de Datos

1. **Productos:** Firebase → Services → Components
2. **Carrito:** Context → Components
3. **Órdenes:** Components → Services → Firebase

## 🔍 Testing y Debugging

Para debuggear la aplicación:

1. **Console del navegador:** Mensajes de error y logs
2. **React Developer Tools:** Estado de componentes
3. **Firebase Console:** Verificar datos en Firestore

## 🚀 Deploy

Para hacer deploy de la aplicación:

1. **Build de producción:**
   ```bash
   npm run build
   ```

2. **Deploy en Firebase Hosting:**
   ```bash
   npm install -g firebase-tools
   firebase login
   firebase init hosting
   firebase deploy
   ```

## 🤝 Contribución

Para contribuir al proyecto:

1. Fork el repositorio
2. Crea una rama para tu feature
3. Realiza los cambios
4. Ejecuta tests
5. Envía un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo LICENSE para detalles.

## 👨‍💻 Autor

Desarrollado como proyecto final del curso de React.

---

**Nota:** Este proyecto es una demostración educativa de una aplicación e-commerce completa con React y Firebase.