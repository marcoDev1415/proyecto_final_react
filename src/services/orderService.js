// Importamos Firebase
import { db } from '../firebase/config';
import { collection, addDoc, getDocs, orderBy, query } from 'firebase/firestore';

// Crear nueva orden
export const createOrder = async (order) => {
  try {
    const orderWithTimestamp = {
      ...order,
      date: new Date().toISOString(),
      status: 'pending'
    };
    
    const docRef = await addDoc(collection(db, 'orders'), orderWithTimestamp);
    return { id: docRef.id };
  } catch (error) {
    console.error('Error creando orden:', error);
    throw error;
  }
};

// Obtener todas las órdenes
export const getAllOrders = async () => {
  try {
    const q = query(collection(db, 'orders'), orderBy('date', 'desc'));
    const querySnapshot = await getDocs(q);
    const orders = [];
    querySnapshot.forEach((doc) => {
      orders.push({ id: doc.id, ...doc.data() });
    });
    return orders;
  } catch (error) {
    console.error('Error obteniendo órdenes:', error);
    throw error;
  }
};

