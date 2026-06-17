/**
 * Script para crear el usuario administrador inicial.
 * Ejecutar: node scripts/seed-admin.js
 *
 * Requiere MONGODB_URI en .env.local
 */

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config({ path: '.env.local' });

const UserSchema = new mongoose.Schema({
  nombre: String,
  cc: String,
  email: { type: String, unique: true },
  password: String,
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
});

const User = mongoose.models.User || mongoose.model('User', UserSchema);

async function seedAdmin() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error('Error: Define MONGODB_URI en .env.local');
    process.exit(1);
  }

  await mongoose.connect(uri);

  const adminEmail = 'admin@usermanager.com';
  const existing = await User.findOne({ email: adminEmail });

  if (existing) {
    console.log('El usuario admin ya existe:', adminEmail);
    await mongoose.disconnect();
    return;
  }

  const hashedPassword = await bcrypt.hash('admin123', 10);

  await User.create({
    nombre: 'Administrador',
    cc: '1234567890',
    email: adminEmail,
    password: hashedPassword,
    role: 'admin',
  });

  console.log('Usuario admin creado exitosamente:');
  console.log('  Email: admin@usermanager.com');
  console.log('  Contraseña: admin123');

  await mongoose.disconnect();
}

seedAdmin().catch((err) => {
  console.error('Error:', err);
  process.exit(1);
});
