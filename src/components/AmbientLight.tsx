export function AmbientLight() {
  return (
    <>
      <div className="ambient" aria-hidden="true">
        <div className="ambient__field">
          <span className="ambient__blob ambient__blob--a" />
          <span className="ambient__blob ambient__blob--b" />
          <span className="ambient__blob ambient__blob--c" />
        </div>
      </div>
      <div className="grain" aria-hidden="true" />
    </>
  );
}
