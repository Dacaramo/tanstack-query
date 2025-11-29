import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// DELETE /api/favorites/[id] - Quitar de favoritos
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const movieId = parseInt(id);

    if (isNaN(movieId)) {
      return NextResponse.json(
        { error: 'ID de película inválido' },
        { status: 400 }
      );
    }

    const removed = db.removeFavorite(movieId);

    if (!removed) {
      return NextResponse.json(
        { error: 'La película no está en favoritos' },
        { status: 404 }
      );
    }

    // ✅ Simular delay de red para mostrar loading states (opcional, solo para curso)
    await new Promise((resolve) => {
      return setTimeout(resolve, 500);
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: 'Error al quitar de favoritos' },
      { status: 500 }
    );
  }
}
