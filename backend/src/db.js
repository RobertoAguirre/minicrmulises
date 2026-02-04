import mongoose from 'mongoose';

const opts = { dbName: 'minicrm' };

export async function connectDB() {
  const std = process.env.MONGODB_URI_STD;
  const srv = process.env.MONGODB_URI;
  if (!std && !srv) throw new Error('MONGODB_URI o MONGODB_URI_STD no definida en .env');

  // Priorizar URI estándar (sin SRV) para evitar bloqueos DNS/SRV en algunas redes
  const first = std || srv;
  const fallback = first === std ? srv : std;

  try {
    await mongoose.connect(first, opts);
    console.log('MongoDB Atlas conectado (db: minicrm)', std ? '[STD]' : '[SRV]');
    return;
  } catch (err) {
    if (!fallback) throw err;
    console.warn('Conexión fallida, intentando con URI alternativa:', err.message);
    await mongoose.connect(fallback, opts);
    console.log('MongoDB Atlas conectado (db: minicrm) [fallback]');
  }
}
