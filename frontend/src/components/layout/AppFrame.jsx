export default function AppFrame({ title, subtitle, sidebar, children }) {
  return (
    <div className="app-shell">
      <header className="hero hero-compact">
        <div>
          <span className="eyebrow">Moore-Landa</span>
          <h1>{title}</h1>
          {subtitle ? <p>{subtitle}</p> : null}
        </div>
      </header>

      <div className="workspace">
        {sidebar ? <aside className="panel sidebar">{sidebar}</aside> : null}
        <main className="main-column">{children}</main>
      </div>
    </div>
  )
}
