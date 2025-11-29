import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import type { Movie } from '@/types/movie';

// GET /api/favorites - Obtener todos los favoritos
export async function GET() {
  try {
    const favorites = db.getFavorites();
    return NextResponse.json(favorites);
  } catch (error) {
    return NextResponse.json(
      { error: 'Error al obtener favoritos' },
      { status: 500 }
    );
  }
}

// POST /api/favorites - Agregar a favoritos
export async function POST(request: NextRequest) {
  try {
    const { movie } = (await request.json()) as { movie: Movie };

    if (!movie || !movie.id) {
      return NextResponse.json(
        { error: 'Datos de película inválidos' },
        { status: 400 }
      );
    }

    // Verificar si ya existe
    if (db.isFavorite(movie.id)) {
      return NextResponse.json(
        { error: 'La película ya está en favoritos' },
        { status: 409 }
      );
    }

    const favorite = db.addFavorite(movie);

    // ✅ Simular delay de red para mostrar loading states (opcional, solo para curso)
    await new Promise((resolve) => {
      return setTimeout(resolve, 500);
    });

    return NextResponse.json(favorite, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Error al agregar a favoritos' },
      { status: 500 }
    );
  }
}
