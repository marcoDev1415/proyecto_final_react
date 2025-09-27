// Importamos Firebase
import { db } from '../firebase/config';
import { 
  collection, 
  doc, 
  getDoc, 
  getDocs, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where 
} from 'firebase/firestore';

// Obtener todos los productos desde Firebase
export const getProducts = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, 'products'));
    const products = [];
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      // Mapear las propiedades para compatibilidad con componentes existentes
      products.push({ 
        id: doc.id, 
        ...data,
        name: data.title, // Mapear title -> name
        img: data.image   // Mapear image -> img
      });
    });
    return products;
  } catch (error) {
    console.error('Error obteniendo productos:', error);
    throw error;
  }
};

// Función específica para el panel admin (sin mapeo de propiedades)
export const getAllProducts = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, 'products'));
    const products = [];
    querySnapshot.forEach((doc) => {
      products.push({ id: doc.id, ...doc.data() });
    });
    return products;
  } catch (error) {
    console.error('Error obteniendo productos:', error);
    throw error;
  }
};

// Obtener producto por ID
export const getProductById = async (id) => {
  try {
    const docRef = doc(db, 'products', id);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      const data = docSnap.data();
      // Mapear las propiedades para compatibilidad con componentes existentes
      return { 
        id: docSnap.id, 
        ...data,
        name: data.title, // Mapear title -> name
        img: data.image   // Mapear image -> img
      };
    } else {
      return null;
    }
  } catch (error) {
    console.error('Error obteniendo producto:', error);
    throw error;
  }
};

// Obtener productos por categoría
export const getProductsByCategory = async (categoryId) => {
  try {
    const q = query(collection(db, 'products'), where('category', '==', categoryId));
    const querySnapshot = await getDocs(q);
    const products = [];
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      // Mapear las propiedades para compatibilidad con componentes existentes
      products.push({ 
        id: doc.id, 
        ...data,
        name: data.title, // Mapear title -> name
        img: data.image   // Mapear image -> img
      });
    });
    return products;
  } catch (error) {
    console.error('Error obteniendo productos por categoría:', error);
    throw error;
  }
};

// Agregar nuevo producto
export const addProduct = async (productData) => {
  try {
    const docRef = await addDoc(collection(db, 'products'), {
      ...productData,
      createdAt: new Date().toISOString()
    });
    return docRef.id;
  } catch (error) {
    console.error('Error agregando producto:', error);
    throw error;
  }
};

// Actualizar producto existente
export const updateProduct = async (productId, productData) => {
  try {
    const productRef = doc(db, 'products', productId);
    await updateDoc(productRef, {
      ...productData,
      updatedAt: new Date().toISOString()
    });
    return true;
  } catch (error) {
    console.error('Error actualizando producto:', error);
    throw error;
  }
};

// Eliminar producto
export const deleteProduct = async (productId) => {
  try {
    await deleteDoc(doc(db, 'products', productId));
    return true;
  } catch (error) {
    console.error('Error eliminando producto:', error);
    throw error;
  }
};

