import { obtenerImagenRifa } from "@/lib/db";

/** Foto pública de una rifa (se sube desde el panel de administración). */
export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const imagen = await obtenerImagenRifa((await params).id);
  if (!imagen) return new Response("Sin imagen", { status: 404 });

  return new Response(imagen.datos, {
    headers: {
      "Content-Type": imagen.tipo,
      // Un minuto de caché: la foto se ve al instante y los cambios del admin llegan rápido
      "Cache-Control": "public, max-age=60, must-revalidate",
    },
  });
}
