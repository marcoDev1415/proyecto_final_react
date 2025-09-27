import { collection, addDoc } from 'firebase/firestore';
import { db } from './config';

// Productos de ejemplo con imágenes que funcionan
const sampleProducts = [
  {
    title: "iPhone 15 Pro",
    description: "El iPhone más avanzado con chip A17 Pro, cámara profesional y diseño en titanio. Perfecto para fotografía profesional y gaming.",
    price: 999999,
    stock: 15,
    category: "electronics",
    image: "https://picsum.photos/300/300?random=1"
  },
  {
    title: "MacBook Air M2",
    description: "Laptop ultradelgada con chip M2, pantalla Liquid Retina de 13.6 pulgadas y hasta 18 horas de duración de batería.",
    price: 1299999,
    stock: 8,
    category: "electronics",
    image: "https://picsum.photos/300/300?random=2"
  },
  {
    title: "AirPods Pro",
    description: "Auriculares inalámbricos con cancelación activa de ruido, audio espacial y resistencia al agua IPX4.",
    price: 249999,
    stock: 25,
    category: "electronics",
    image: "https://picsum.photos/300/300?random=3"
  },
  {
    title: "Remera Nike Dri-FIT",
    description: "Remera deportiva con tecnología Dri-FIT que absorbe el sudor. Ideal para entrenamientos y actividades deportivas.",
    price: 5999,
    stock: 50,
    category: "clothing",
    image: "https://picsum.photos/300/300?random=4"
  },
  {
    title: "Jeans Levi's 501",
    description: "Los jeans clásicos Levi's 501 con corte recto original. Confeccionados en denim 100% algodón de alta calidad.",
    price: 8999,
    stock: 30,
    category: "clothing",
    image: "https://picsum.photos/300/300?random=5"
  },
  {
    title: "Zapatillas Adidas Ultraboost",
    description: "Zapatillas de running con tecnología Boost para máxima comodidad y retorno de energía en cada paso.",
    price: 18999,
    stock: 20,
    category: "clothing",
    image: "https://picsum.photos/300/300?random=6"
  },
  {
    title: "El Principito",
    description: "El clásico libro de Antoine de Saint-Exupéry. Una historia atemporal sobre la amistad, el amor y la vida.",
    price: 2999,
    stock: 40,
    category: "books",
    image: "https://picsum.photos/300/300?random=7"
  },
  {
    title: "Cien Años de Soledad",
    description: "La obra maestra de Gabriel García Márquez. Una novela fundamental del realismo mágico latinoamericano.",
    price: 3499,
    stock: 35,
    category: "books",
    image: "https://picsum.photos/300/300?random=8"
  },
  {
    title: "Harry Potter Colección",
    description: "Colección completa de los 7 libros de Harry Potter de J.K. Rowling. Edición especial con tapas duras.",
    price: 15999,
    stock: 12,
    category: "books",
    image: "https://picsum.photos/300/300?random=9"
  }
];

// Función para agregar productos de ejemplo
export const addSampleProducts = async () => {
  try {
    console.log('Agregando productos de ejemplo...');
    
    for (const product of sampleProducts) {
      const docRef = await addDoc(collection(db, 'products'), {
        ...product,
        createdAt: new Date().toISOString()
      });
      console.log(`✅ Producto "${product.title}" agregado con ID: ${docRef.id}`);
    }
    
    console.log('🎉 ¡Todos los productos de ejemplo han sido agregados!');
    return true;
  } catch (error) {
    console.error('❌ Error agregando productos:', error);
    return false;
  }
};

// Para ejecutar manualmente en la consola del navegador:
// import { addSampleProducts } from './firebase/sampleProducts';
// addSampleProducts();
