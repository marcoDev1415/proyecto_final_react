import { collection, addDoc } from 'firebase/firestore';
import { db } from './config';
import { products } from '../data/products';

// Función para inicializar los productos en Firestore
// NOTA: Ejecutar solo una vez para cargar los datos iniciales
export const initializeProducts = async () => {
  try {
    console.log('Iniciando carga de productos a Firestore...');
    
    for (const product of products) {
      // Removemos el ID del objeto ya que Firestore generará uno automáticamente
      const { id, ...productData } = product;
      
      const docRef = await addDoc(collection(db, 'products'), productData);
      console.log(`Producto agregado con ID: ${docRef.id}`);
    }
    
    console.log('¡Todos los productos han sido cargados exitosamente!');
  } catch (error) {
    console.error('Error agregando productos: ', error);
  }
};

// Para ejecutar esta función, descomenta la siguiente línea:
// initializeProducts();

