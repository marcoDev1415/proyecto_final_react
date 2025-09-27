# Configuración de Firebase para TechStore

## 📋 Pasos Detallados para Configurar Firebase

### 1. Crear Proyecto en Firebase

1. Ve a [Firebase Console](https://console.firebase.google.com/)
2. Haz clic en "Crear un proyecto"
3. Nombra tu proyecto (ej: "techstore-ecommerce")
4. Habilita o deshabilita Google Analytics (opcional)
5. Haz clic en "Crear proyecto"

### 2. Configurar Firestore Database

1. En el panel izquierdo, selecciona "Firestore Database"
2. Haz clic en "Crear base de datos"
3. Selecciona "Empezar en modo de prueba" (para desarrollo)
4. Elige una ubicación cercana a tus usuarios
5. Haz clic en "Listo"

### 3. Configurar Reglas de Firestore

En la pestaña "Reglas" de Firestore, usa estas reglas para desarrollo:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Permitir lectura y escritura para productos
    match /products/{productId} {
      allow read: if true;
      allow write: if false; // Solo lectura para productos
    }
    
    // Permitir escritura para órdenes
    match /orders/{orderId} {
      allow read, write: if true;
    }
  }
}
```

### 4. Obtener Credenciales del Proyecto

1. Ve a "Configuración del proyecto" (ícono de engranaje)
2. Scroll hacia abajo hasta "Tus apps"
3. Haz clic en el ícono de web `</>`
4. Registra tu app con un nombre (ej: "techstore-web")
5. **NO** habilites Firebase Hosting por ahora
6. Copia la configuración que aparece

### 5. Actualizar Configuración en el Proyecto

Reemplaza el contenido de `src/firebase/config.js` con tus credenciales:

```javascript
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIza...", // Tu API Key
  authDomain: "tu-proyecto.firebaseapp.com",
  projectId: "tu-proyecto-id",
  storageBucket: "tu-proyecto.appspot.com", 
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

export default app;
```

### 6. Cargar Datos Iniciales

1. Abre `src/firebase/initializeData.js`
2. Descomenta la última línea: `initializeProducts()`
3. Guarda el archivo
4. Ejecuta la aplicación: `npm start`
5. Abre la consola del navegador para ver el progreso
6. Una vez completado, **vuelve a comentar** la línea para evitar duplicados
7. Verifica en Firebase Console que los productos se hayan creado

### 7. Actualizar Servicios para Usar Firebase

En `src/services/productService.js` y `src/services/orderService.js`, cambia a usar Firebase:

1. Comenta las funciones mock (con delay)
2. Descomenta las funciones de Firebase
3. Importa desde `firestoreService.js` en lugar de usar datos mock

### 8. Verificar Funcionamiento

1. Ve a Firebase Console > Firestore Database
2. Deberías ver las colecciones:
   - `products`: Con 12 productos de ejemplo
   - `orders`: Se creará cuando hagas tu primera compra

### 9. Configuración para Producción

Para usar en producción, actualiza las reglas de Firestore:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Solo lectura para productos
    match /products/{productId} {
      allow read: if true;
      allow write: if false;
    }
    
    // Permitir solo creación de órdenes, no edición
    match /orders/{orderId} {
      allow create: if true;
      allow read, update, delete: if false;
    }
  }
}
```

## 🔍 Troubleshooting

### Error: "Firebase not configured"
- Verifica que las credenciales estén correctas en `config.js`
- Asegúrate de que el proyecto esté activo en Firebase Console

### Error: "Permission denied"
- Revisa las reglas de Firestore
- Asegúrate de que las reglas permitan las operaciones necesarias

### Productos no aparecen
- Verifica que los productos se hayan cargado en Firestore
- Checa la consola del navegador por errores
- Asegúrate de usar `firestoreService.js` en lugar de datos mock

### Error al crear órdenes
- Verifica que las reglas permitan escribir en la colección `orders`
- Checa que todos los campos requeridos estén presentes

## 📊 Estructura de Datos en Firestore

### Colección: `products`
```javascript
{
  name: "iPhone 14 Pro",
  category: "electronics", 
  description: "Descripción del producto...",
  price: 1299000,
  stock: 10,
  img: "https://..."
}
```

### Colección: `orders`
```javascript
{
  items: [
    {
      id: "product-id",
      name: "Product name", 
      price: 100000,
      quantity: 2,
      img: "https://..."
    }
  ],
  buyer: {
    name: "Juan Pérez",
    email: "juan@email.com", 
    phone: "123456789"
  },
  total: 200000,
  date: Timestamp
}
```

## 🚀 Tips Adicionales

1. **Backup**: Exporta tus datos regularmente
2. **Monitoring**: Usa Firebase Analytics para insights
3. **Security**: Nunca expongas credenciales en repositories públicos
4. **Performance**: Considera implementar paginación para grandes catálogos
5. **Caching**: Implementa estrategias de cache para mejor performance

¡Tu aplicación TechStore ya está lista para funcionar con Firebase! 🎉

