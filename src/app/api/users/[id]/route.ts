import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';
import type { UserRole } from '@/types/user';

interface RouteParams {
  params: Promise<{ id: string }>;
}

interface UpdateUserBody {
  nombre?: string;
  cc?: string;
  email?: string;
  password?: string;
  role?: UserRole;
}

export async function PUT(request: Request, { params }: RouteParams) {
  try {
    const { id } = await params;
    const { nombre, cc, email, password, role } =
      (await request.json()) as UpdateUserBody;

    if (!nombre || !cc || !email || !role) {
      return NextResponse.json(
        { error: 'Nombre, cédula, email y rol son obligatorios' },
        { status: 400 }
      );
    }

    await connectDB();

    const updateData: {
      nombre: string;
      cc: string;
      email: string;
      role: UserRole;
      password?: string;
    } = {
      nombre,
      cc,
      email: email.toLowerCase(),
      role,
    };

    if (password && password.trim() !== '') {
      updateData.password = await bcrypt.hash(password, 10);
    }

    const user = await User.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    }).select('-password');

    if (!user) {
      return NextResponse.json(
        { error: 'Usuario no encontrado' },
        { status: 404 }
      );
    }

    return NextResponse.json(user);
  } catch (error) {
    console.error('PUT user error:', error);
    return NextResponse.json(
      { error: 'Error al actualizar usuario' },
      { status: 500 }
    );
  }
}

export async function DELETE(_request: Request, { params }: RouteParams) {
  try {
    const { id } = await params;

    await connectDB();

    const user = await User.findByIdAndDelete(id);

    if (!user) {
      return NextResponse.json(
        { error: 'Usuario no encontrado' },
        { status: 404 }
      );
    }

    return NextResponse.json({ message: 'Usuario eliminado correctamente' });
  } catch (error) {
    console.error('DELETE user error:', error);
    return NextResponse.json(
      { error: 'Error al eliminar usuario' },
      { status: 500 }
    );
  }
}
