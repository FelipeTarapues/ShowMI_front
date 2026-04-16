export default function PopularPage() {
  const tracks = [
    { id: 1 },
    { id: 2 },
    { id: 3 },
  ]

  return (
    <div style={{
      padding: '40px 48px',
    }}>
      {/* Badge TOP GLOBAL */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '12px' }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--purple-light)" strokeWidth="2.5">
          <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
          <polyline points="17 6 23 6 23 12"/>
        </svg>
        <span style={{ color: 'var(--purple-light)', fontSize: '12px', fontWeight: 600, letterSpacing: '0.1em' }}>
          TOP GLOBAL
        </span>
      </div>

      {/* Título */}
      <h1 style={{
        color: 'var(--text-primary)',
        fontSize: '36px',
        fontWeight: 800,
        marginBottom: '12px',
      }}>
        Tendencias Populares
      </h1>

      {/* Descripción */}
      <p style={{
        color: 'var(--text-muted)',
        fontSize: '14px',
        lineHeight: 1.6,
        marginBottom: '40px',
        maxWidth: '420px',
      }}>
        Descubre las 3 canciones más destacadas del momento en la comunidad ShowMI.
      </p>

      {/* Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '24px',
      }}>
        {tracks.map((track) => (
          <div key={track.id} style={{
            backgroundColor: 'var(--bg-surface)',
            border: '1px solid var(--border)',
            borderRadius: '12px',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}>
            {/* Imagen placeholder con nota musical */}
            <div style={{
              backgroundColor: '#2A1A4A',
              borderRadius: '8px',
              height: '175px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="#5B21B6">
                <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/>
              </svg>
            </div>

            {/* Líneas skeleton de info */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', padding: '4px 0' }}>
              {/* Fila 1 — título y duración */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{
                  height: '8px', width: '90px',
                  backgroundColor: '#3A2A5A',
                  borderRadius: '4px',
                }}/>
                <div style={{
                  height: '8px', width: '36px',
                  backgroundColor: '#3A2A5A',
                  borderRadius: '4px',
                }}/>
              </div>
              {/* Fila 2 — barra larga */}
              <div style={{
                height: '8px', width: '140px',
                backgroundColor: '#4A2A7A',
                borderRadius: '4px',
              }}/>
              {/* Fila 3 — barra corta */}
              <div style={{
                height: '8px', width: '100px',
                backgroundColor: '#3A2A5A',
                borderRadius: '4px',
              }}/>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}