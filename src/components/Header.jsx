function Header({ roomCount }) {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="header-logo">
          <img src="/booksearchLogo2.png" alt="Booksearch" className="logo-img" />
        </div>
        <h1 className="header-title">
          Boka ett <em>grupprum</em>
        </h1>
        <p className="header-sub">
          Hitta och boka ett av våra lediga grupprum för möten och studier.
        </p>
      </div>
    </header>
  )
}

export default Header