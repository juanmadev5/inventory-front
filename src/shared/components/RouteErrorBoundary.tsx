export function RouteErrorBoundary() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-2 p-8 text-center">
      <h2 className="text-lg font-semibold text-text">Ha ocurrido un error</h2>
      <p className="text-text-muted">No se pudo cargar esta página.</p>
    </div>
  );
}
