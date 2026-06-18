import mongoose, { Schema, type Model } from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });
dotenv.config({ path: '.env' });

interface SeedUser {
  nombre: string;
  cc: string;
  email: string;
  password: string;
  role: 'user' | 'admin';
}

const UserSchema = new Schema<SeedUser>({
  nombre: String,
  cc: String,
  email: { type: String, unique: true },
  password: String,
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
});

const User: Model<SeedUser> =
  mongoose.models.User ||
  mongoose.model<SeedUser>('User', UserSchema, 'user');

async function seedAdmin(): Promise<void> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error('Error: Define MONGODB_URI en .env.local o .env');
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

seedAdmin().catch((err: unknown) => {
  console.error('Error:', err);
  process.exit(1);
});
