import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';
import { sendWelcomeEmail } from '@/lib/email';
import type { UserRole } from '@/types/user';

interface CreateUserBody {
  nombre?: string;
  cc?: string;
  email?: string;
  password?: string;
  role?: UserRole;
}

export async function GET() {
  try {
    await connectDB();
    const users = await User.find({}).select('-password').sort({ createdAt: -1 });
    return NextResponse.json(users);
  } catch (error) {
    console.error('GET users error:', error);
    return NextResponse.json(
      { error: 'Error al obtener usuarios' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const { nombre, cc, email, password, role } =
      (await request.json()) as CreateUserBody;

    if (!nombre || !cc || !email || !password || !role) {
      return NextResponse.json(
        { error: 'Todos los campos son obligatorios' },
        { status: 400 }
      );
    }

    await connectDB();

    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return NextResponse.json(
        { error: 'El email ya está registrado' },
        { status: 409 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      nombre,
      cc,
      email: email.toLowerCase(),
      password: hashedPassword,
      role,
    });

    try {
      await sendWelcomeEmail({ nombre, email, password });
    } catch (emailError) {
      console.error('Error enviando email de bienvenida:', emailError);
    }

    const { password: _password, ...userResponse } = user.toObject();

    return NextResponse.json(userResponse, { status: 201 });
  } catch (error) {
    console.error('POST users error:', error);
    const message =
      error instanceof Error ? error.message : 'Error al crear usuario';
    const isDev = process.env.NODE_ENV === 'development';
    return NextResponse.json(
      {
        error: isDev && message.includes('auth')
          ? 'No se pudo conectar a MongoDB. Revisa usuario/contraseña en MONGODB_URI'
          : 'Error al crear usuario',
        ...(isDev && { detail: message }),
      },
      { status: 500 }
    );
  }
}
