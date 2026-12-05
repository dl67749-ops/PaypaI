import { ReactNode, useEffect, useState } from 'react'

type Page = 'home' | 'send' | 'amount' | 'done'

function Icon({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

const contacts = [
  { name: 'CrankyADS', initials: 'C', style: 'mint' },
  { name: 'Aniriangelys Gonzales Fe…', initials: 'AG', style: 'blue' },
  { name: 'Randy Alcantara', initials: 'RA', style: 'photo' },
  { name: 'Ángel Martínez', initials: 'AM', style: 'navy' },
]

const quickActions = [
  {
    label: 'Enviar / Solicitar',
    kind: 'transfer',
    icon: <><path d="M5 8h13m0 0-4-4m4 4-4 4M19 16H6m0 0 4 4m-4-4 4-4" /></>,
  },
  {
    label: 'Transferir fondos',
    kind: 'wallet',
    icon: <><path d="M4 7h13a2 2 0 0 1 2 2v10H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h12v3" /><circle cx="17" cy="16" r="5" /><path d="M17 13v6M14 16h6" /></>,
  },
  {
    label: 'Crear un formato de pago',
    kind: 'invoice',
    icon: <><rect x="5" y="3" width="14" height="18" rx="1" /><path d="M9 8h6M9 12h6M9 16h6" /></>,
  },
  {
    label: 'Asociar tarjeta o cuenta bancaria',
    kind: 'bank',
    icon: <><path d="m3 9 9-5 9 5M5 10v8M10 10v8M19 10v8M3 20h18" /><circle cx="18" cy="17" r="5" /><path d="M18 14v6M15 17h6" /></>,
  },
  {
    label: 'Más',
    kind: 'more',
    icon: <><circle cx="12" cy="5" r="1" fill="currentColor" /><circle cx="12" cy="12" r="1" fill="currentColor" /><circle cx="12" cy="19" r="1" fill="currentColor" /></>,
  },
]

export default function App() {
  const [page, setPage] = useState<Page>('home')
  const [selected, setSelected] = useState('María Rodríguez')
  const [query, setQuery] = useState('')
  const [amount, setAmount] = useState('')
  const [note, setNote] = useState('')
  const [mobileMenu, setMobileMenu] = useState(false)
  const [balance, setBalance] = useState(97348.00);
  const [movimientos, setMovimientos] = useState<any[]>([]);
  const [BalancePago, setBalancePago] = useState(63429.00);
  useEffect(() => {
    document.title = 'Pago: enviar y solicitar'
  }, [])

  const goToContact = (name: string) => {
    setSelected(name === 'CrankyADS' ? 'María Rodríguez' : name.replaceAll('…', ' '))
    setPage('amount')
    window.scrollTo(0, 0)
  }
  const [unlocked, setUnlocked] = useState(false);
  const [pass, setPass] = useState("");
  const [error, setError] = useState(false);

  if (!unlocked) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg, #0f172a, #1e293b, #334155)", padding: "20px", fontFamily: "sans-serif" }}>
        <div style={{ background: "white", width: "100%", maxWidth: "380px", padding: "32px", borderRadius: "24px", boxShadow: "0 20px 50px rgba(0,0,0,0.4)", textAlign: "center" }}>
          <div style={{ width: "70px", height: "70px", background: "#0f172a", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "32px", margin: "0 auto 16px" }}>🔒</div>
          <h1 style={{ margin: "0 0 6px", fontSize: "24px", color: "#0f172a" }}>Bienvenido</h1>
          <p style={{ margin: "0 0 24px", color: "#64748b", fontSize: "14px" }}>Introduce tu clave para continuar</p>

          <input
            type="password"
            value={pass}
            onChange={(e) => { setPass(e.target.value); setError(false); }}
            onKeyDown={(e) => { if (e.key === "Enter" && pass === "Ñandu11") setUnlocked(true); else if (e.key === "Enter") setError(true); }}
            placeholder="Tu clave"
            style={{ width: "100%", padding: "14px", borderRadius: "12px", border: error ? "2px solid #ef4444" : "2px solid #e2e8f0", outline: "none", fontSize: "15px", boxSizing: "border-box" }}
          />
          {error ? <p style={{ color: "#ef4444", fontSize: "13px", margin: "8px 0 0" }}>Clave incorrecta, intenta de nuevo</p> : null}

          <button
            onClick={() => { if (pass === "Ñandu11") setUnlocked(true); else setError(true); }}
            style={{ width: "100%", marginTop: "16px", padding: "14px", borderRadius: "12px", border: "none", background: "#0f172a", color: "white", fontSize: "16px", fontWeight: "bold", cursor: "pointer" }}
          >
            Entrar
          </button>
          <p style={{ fontSize: "12px", color: "#94a3b8", marginTop: "16px" }}>Acceso protegido</p>
        </div>
      </div>
    );
  }
  return (
    <div className="pago-app">
      {page !== 'amount' && page !== 'done' && (
        <header className="topbar">
          <div className="topbar-inner">
            <button className="brand" onClick={() => setPage('home')} aria-label="Pago, inicio">
              <span className="brand-back">P</span>
              <span className="brand-front">P</span>
            </button>

            <nav className="desktop-nav" aria-label="Navegación principal">
              <button className={page === 'home' ? 'active' : ''} onClick={() => setPage('home')}>Inicio</button>
              <button>PYUSD</button>
              <button className={page === 'send' ? 'active' : ''} onClick={() => setPage('send')}>Enviar y solicitar</button>
              <button>Cartera</button>
              <button>Movimientos</button>
              <button>Ayuda</button>
            </nav>

            <div className="top-actions">
              <button aria-label="Notificaciones">
                <Icon><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></Icon>
              </button>
              <button aria-label="Configuración">
                <Icon><circle cx="12" cy="12" r="3" /><path d="M19 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.4 2.4-.1-.1A1.7 1.7 0 0 0 15 19a1.7 1.7 0 0 0-1 1.6V21h-4v-.4A1.7 1.7 0 0 0 9 19a1.7 1.7 0 0 0-1.9.3l-.1.1L4.6 17l.1-.1A1.7 1.7 0 0 0 5 15a1.7 1.7 0 0 0-1.6-1H3v-4h.4A1.7 1.7 0 0 0 5 9a1.7 1.7 0 0 0-.3-1.9L4.6 7 7 4.6l.1.1A1.7 1.7 0 0 0 9 5a1.7 1.7 0 0 0 1-1.6V3h4v.4A1.7 1.7 0 0 0 15 5a1.7 1.7 0 0 0 1.9-.3l.1-.1L19.4 7l-.1.1A1.7 1.7 0 0 0 19 9a1.7 1.7 0 0 0 1.6 1h.4v4h-.4A1.7 1.7 0 0 0 19 15Z" /></Icon>
              </button>
              <button className="logout">Cerrar sesión</button>
              <button className="hamburger" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Menú">
                <Icon><path d="M4 6h16M4 12h16M4 18h16" /></Icon>
              </button>
            </div>
          </div>
          {mobileMenu && (
            <nav className="mobile-nav">
              <button onClick={() => { setPage('home'); setMobileMenu(false) }}>Inicio</button>
              <button onClick={() => { setPage('send'); setMobileMenu(false) }}>Enviar y solicitar</button>
              <button>Cartera</button>
              <button>Movimientos</button>
              <button>Ayuda</button>
            </nav>
          )}
        </header>
      )}

      {page === 'home' && (
        <main className="home-layout">
          <section className="balance-column">
            <div className="balance-card">
              <button className="dots" aria-label="Opciones">•••</button>
              <h2>Saldo de Paypal</h2>
              <p style={{ fontSize: '48px', fontWeight: 'bold', margin: '4px 0' }}>US${Number(balance).toLocaleString('en-US')}</p>
              <p className="available">Disponible</p>
              <button className="dark-pill">Transferir fondos</button>
            </div>
            <div className="balance-card crypto-card">
              <button className="dots" aria-label="Opciones">•••</button>
              <h2>Paypal USD</h2>
              <p style={{ fontSize: '48px', fontWeight: 'bold', margin: '4px 0' }}>US${Number(BalancePago).toLocaleString('en-US')}</p>
              <p className="reward">Obtener 4.00 % de recompensa</p>
              <button className="dark-pill">Comprar</button>
            </div>
            <div style={{ background: 'white', borderRadius: '16px', padding: '16px', marginTop: '20px' }}>
              <h3 style={{ margin: '0 0 12px 0' }}>Movimientos</h3>
              {movimientos.length === 0 ? <p style={{ color: '#888' }}>Aún no tienes movimientos</p> : movimientos.map((m, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #eee' }}>
                  <span>•Enviado a {m.nombre} - {m.fecha}</span>
                  <span style={{ color: 'red', fontWeight: 'bold' }}>- US${m.monto}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="home-actions">
            <div className="quick-grid">
              {quickActions.map((action) => (
                <button
                  key={action.kind}
                  className="quick-action"
                  onClick={() => action.kind === 'transfer' && setPage('send')}
                >
                  <span className="quick-icon"><Icon>{action.icon}</Icon></span>
                  <span>{action.label}</span>
                </button>
              ))}
            </div>

            <div className="send-again">
              <div className="section-heading">
                <h2>Enviarlo de nuevo</h2>
                <button className="dots" aria-label="Opciones">•••</button>
              </div>
              <div className="bg-white rounded-xl p-4 mt-4 shadow-sm">
                <h3 className="font-bold">Cuentas bancarias y tarjetas</h3>
                <button className="text-blue-600 font-semibold mt-3">
                  Asociar tarjeta o cuenta bancaria
                </button>
              </div>

              <div className="relative overflow-hidden rounded-2xl p-4 mt-3 ml-0 text-gray-800 shadow-2xl border border-white/60 bg-gradient-to-br from-zinc-300 via-zinc-100 to-zinc-400 w-[340px] aspect-[16/10]">
                <div className="absolute inset-0 bg-gradient-to-tr from-white/70 via-transparent to-black/10 pointer-events-none"></div>
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/40 blur-2xl rounded-full"></div>
                <div className="relative flex justify-between items-start">
                  <p className="font-black tracking-[0.25em] text-xl">AMERICAN EXPRESS</p>
                  <p className="text-[10px] tracking-[0.3em] font-bold mt-1">PLATINUM</p>
                </div>
                <div className="relative flex items-center gap-3 mt-2">
                  <div className="w-10 h-7 bg-gradient-to-br from-yellow-200 to-yellow-500 rounded-md border border-yellow-600/50 flex items-center justify-center">
                    <div className="w-7 h-4 border border-yellow-700/60 rounded-[3px] grid grid-cols-2">
                      <div className="border-r border-b border-yellow-700/60"></div>
                      <div className="border-b border-yellow-700/60"></div>
                      <div className="border-r border-yellow-700/60"></div>
                      <div></div>
                    </div>
                  </div>
                  <p className="text-2xl">)))</p>
                </div>
                <p className="relative tracking-[0.2em] text-[17px] font-semibold mt-2">•••• •••• •••• 1375</p>
                <div className="relative flex justify-between items-end mt-2">
                  <div>
                    <p className="text-[8px] tracking-widest text-gray-500">TITULAR</p>
                    <p className="font-bold text-sm">FUNDACION AL SAUD</p>
                  </div>
                  <p className="font-black italic text-lg">VISA</p>
                </div>
              </div>
              <div className="home-contacts">
                {contacts.slice(0, 3).map((contact) => (
                  <button key={contact.name} onClick={() => goToContact(contact.name)} className="home-contact">
                    <ContactAvatar contact={contact} />
                    <span>{contact.name}</span>
                  </button>
                ))}
                <button className="home-contact" onClick={() => setPage('send')}>
                  <span className="contact-avatar search-avatar"><Icon><circle cx="10" cy="10" r="6" /><path d="m20 20-5.5-5.5" /></Icon></span>
                  <span>Buscar</span>
                </button>
              </div>
            </div>
          </section>
        </main>
      )}

      {page === 'send' && (
        <main className="send-layout">
          <section className="send-primary">
            <h1>Enviar y solicitar pagos</h1>
            <div className="recipient-search">
              <Icon><circle cx="10" cy="10" r="6.5" /><path d="m20 20-5.5-5.5" /></Icon>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Nombre, usuario, correo electrónico, celular"
                aria-label="Buscar destinatario"
              />
            </div>
            <div className="bg-white rounded-xl p-4 mt-4 shadow-sm">
              <h3 className="font-bold">Cuentas bancarias y tarjetas</h3>
              <button className="text-blue-600 font-semibold mt-3">
                Asociar tarjeta o cuenta bancaria
              </button>
            </div>
            <button
              className="next-button"
              disabled={!query.trim()}
              onClick={() => goToContact(query)}
            >
              Siguiente
            </button>

            <div className="send-contacts">
              {contacts.map((contact) => (
                <button key={contact.name} onClick={() => goToContact(contact.name)}>
                  <ContactAvatar contact={contact} />
                  <span>{contact.name}</span>
                </button>
              ))}
            </div>
            <button className="show-all">Mostrar todos los contactos</button>
          </section>

          <aside className="more-ways">
            <h2>Más formas de enviar<br />dinero</h2>
            <button className="payment-link">
              <span className="payment-icon">
                <Icon><path d="M3 5h15v14H3zM3 9h15M7 3v4M14 3v4M7 13h7M7 16h5" /></Icon>
              </span>
              <span>
                <strong>Enviar un formato de pago de Pago</strong>
                <small>Personalice, rastree y envíe formatos de pago.</small>
              </span>
            </button>
          </aside>
        </main>
      )}

      {page === 'amount' && (
        <main className="amount-page">
          <button className="amount-back" onClick={() => setPage('send')}>
            <Icon><path d="m15 18-6-6 6-6" /></Icon>
            Volver
          </button>
          <section className="amount-card">
            <div className="recipient-head">
              <span className="recipient-avatar">
                {selected.split(' ').map((word) => word[0]).slice(0, 2).join('').toUpperCase()}
              </span>
              <div>
                <h1>{selected}</h1>
                <p>@{selected.toLowerCase().replaceAll(' ', '')}</p>
              </div>
            </div>

            <div className="money-row">
              <div className="money-input">
                <span>$</span>
                <input
                  value={amount ? Number(amount.replaceAll(',', '')).toLocaleString('en-US') : ''}
                  onChange={(event) => setAmount(event.target.value.replaceAll(',', '').replace(/[^0-9]/g, ''))}
                  placeholder="0.00"
                  inputMode="decimal"
                  aria-label="Monto"
                />
              </div>
              <button className="currency">USD <Icon><path d="m7 10 5 5 5-5" /></Icon></button>
            </div>

            <div className="note-box">
              <textarea
                maxLength={280}
                value={note}
                onChange={(event) => setNote(event.target.value)}
                placeholder="Agregar una nota"
              />
              <span>{note.length}/280</span>
            </div>
          </section>

          <p className="terms">Para obtener más información, lea nuestros términos.</p>
          <div className="amount-actions">
            <button onClick={() => {
              setBalance(balance - Number(amount));
              setMovimientos([{ nombre: selected || query || 'Envío', monto: amount, fecha: new Date().toLocaleDateString() }, ...movimientos]);
              setPage('done');
            }}>
              Enviar</button>
          </div>
        </main>
      )}
      {page === 'done' && (
        <main className="done-page">
          <div style={{ textAlign: 'center', marginBottom: '10px', fontSize: '32px', fontWeight: '900' }}>
            <span style={{ color: '#003087' }}>Pay</span><span style={{ color: '#009CDE' }}>Pal</span>
          </div>
          <span className="done-check"><Icon><path d="m5 12 4 4L19 6" /></Icon></span>
          <h1>Payment successful</h1>
          <p>El pago para {selected} se completó correctamente.</p>
          <button onClick={() => { setPage('home'); setAmount(''); setNote('') }}>Volver al inicio</button>
          <small>Pago hecho correctamente.</small>
        </main>
      )}
    </div>
  );
}

function ContactAvatar({ contact }: { contact: (typeof contacts)[number] }) {
  return (
    <span className={`contact-avatar ${contact.style}`}>
      {contact.style === 'mint' ? (
        <span className="mint-symbol"><i /><b /></span>
      ) : contact.style === 'photo' ? (
        <span className="dog-face">R</span>
      ) : contact.initials}
    </span>
  )
}