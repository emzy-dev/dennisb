import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { LayoutDashboard, ArrowLeftRight, Wallet, FileText, CreditCard, ShieldCheck, Settings, UserRound, Bell, Search, Eye, EyeOff, ChevronDown, ChevronRight, Plus, Download, LockKeyhole, LogOut, Menu, X, ArrowUpRight, ArrowDownLeft, MoreHorizontal, CheckCircle2, AlertCircle, HelpCircle, Copy, Smartphone, Globe, Mail, Fingerprint } from 'lucide-react';
import './style.css';

const money = n => '$' + Number(n).toLocaleString('en-US', {minimumFractionDigits:2, maximumFractionDigits:2});
const nav = [
  ['Overview', LayoutDashboard], ['Transfers', ArrowLeftRight], ['Deposit', Wallet],
  ['Statements', FileText], ['Debit card', CreditCard], ['Security', ShieldCheck], ['Settings', Settings], ['Account information', UserRound]
];

function App() {
  const [logged, setLogged] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [page, setPage] = useState('Overview');
  const [showBalance, setShowBalance] = useState(true);
  const [flipped, setFlipped] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [modal, setModal] = useState('');
  const [copied, setCopied] = useState(false);
  const [alerts, setAlerts] = useState(true);

  function login(e) {
    e.preventDefault();
    if (username.trim().toLowerCase() === 'dennis bylina' && password === '12345') {
      setLogged(true); setError('');
    } else setError('The username or password is incorrect. Please try again.');
  }
  const selectPage = p => { setPage(p); setMenuOpen(false); if (['Transfers','Deposit','Statements'].includes(p)) setModal(p); };
  const copyAccount = () => { navigator.clipboard?.writeText('0847 2910 5632'); setCopied(true); setTimeout(()=>setCopied(false),1500); };
  const signOut = () => { setLogged(false); setPage('Overview'); setUsername(''); setPassword(''); };

  if (!logged) return <div className="login-wrap">
    <div className="login-left">
      <div className="brand"><div className="brand-mark">C</div><span>cedarstone<span className="brand-light"> financial</span></span></div>
      <div className="login-copy"><span className="eyebrow">BANKING, MADE CLEAR</span><h1>A simpler way<br/>to manage your money.</h1><p>A clean, modern digital banking interface designed around clarity, control, and confidence.</p></div>
      <div className="login-foot">© 2026 Cedarstone Financial <span>Privacy&nbsp;&nbsp; · &nbsp;&nbsp;Security</span></div>
    </div>
    <div className="login-right">
      <form className="login-card" onSubmit={login}>
        <div className="mobile-brand brand"><div className="brand-mark">C</div><span>cedarstone<span className="brand-light"> financial</span></span></div>
        <div className="login-icon"><LockKeyhole size={22}/></div>
        <span className="eyebrow">ONLINE BANKING</span><h2>Welcome back</h2><p className="muted">Sign in to access your account.</p>
        <label>Username</label><input value={username} onChange={e=>setUsername(e.target.value)} placeholder="Enter your username" autoComplete="username"/>
        <label>Password</label><input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter your password" type="password" autoComplete="current-password"/>
        {error && <div className="error"><AlertCircle size={16}/>{error}</div>}
        <button className="primary full" type="submit">Sign in <ChevronRight size={17}/></button>
        <div className="login-help"><ShieldCheck size={16}/> Secure sign-in experience</div>
        <div className="practice-note"><strong>Classroom interface</strong><br/>This fictional banking interface is for web-development practice only. It does not connect to a bank or move real money.</div>
      </form>
    </div>
  </div>;

  return <div className="app-shell">
    <aside className={`sidebar ${menuOpen?'open':''}`}>
      <div className="brand side-brand"><div className="brand-mark">C</div><span>cedarstone<span className="brand-light"> financial</span></span><button className="close-menu" onClick={()=>setMenuOpen(false)}><X/></button></div>
      <div className="profile-mini"><div className="avatar">DB</div><div><strong>Dennis Bylina</strong><small>Personal checking</small></div><ChevronDown size={15}/></div>
      <div className="nav-label">MENU</div>
      <nav>{nav.map(([name,Icon])=><button key={name} className={`nav-item ${page===name?'active':''}`} onClick={()=>selectPage(name)}><Icon size={18}/><span>{name}</span>{name==='Transfers'&&<span className="nav-dot"/>}</button>)}</nav>
      <div className="sidebar-bottom"><div className="help-box"><div className="help-icon"><HelpCircle size={18}/></div><strong>Need a hand?</strong><p>Visit the help center for guidance.</p><button onClick={()=>setModal('Help center')}>Get support <ArrowUpRight size={14}/></button></div><button className="nav-item logout" onClick={signOut}><LogOut size={18}/> Sign out</button></div>
    </aside>
    <main className="main-area">
      <header className="topbar"><div className="top-left"><button className="hamburger" onClick={()=>setMenuOpen(true)}><Menu/></button><div className="crumb">Personal banking <ChevronRight size={14}/> <strong>{page}</strong></div></div><div className="top-actions"><div className="searchbox"><Search size={16}/><input placeholder="Search"/></div><button className="icon-btn notification" onClick={()=>setAlerts(!alerts)}><Bell size={19}/>{alerts&&<i/>}</button><div className="top-avatar">DB</div></div></header>
      <div className="content">
        <div className="practice-banner"><span><AlertCircle size={16}/> <strong>Classroom interface</strong> — fictional account data; no real banking or money movement.</span><button onClick={()=>setAlerts(false)}>Dismiss</button></div>
        {page==='Overview' ? <>
          <div className="welcome-row"><div><span className="eyebrow">PERSONAL DASHBOARD</span><h1>Welcome back, Dennis <span className="wave">✦</span></h1><p className="muted">Here’s what’s happening with your account today.</p></div><div className="date-pill">Friday, December 11, 2026</div></div>
          <section className="balance-card"><div className="balance-top"><span>AVAILABLE BALANCE</span><span className="account-status"><i/> Account overview</span></div><div className="balance-amount">{showBalance?money(500000):'••••••••••'}</div><div className="balance-bottom"><span>USD · Checking account</span><button onClick={()=>setShowBalance(!showBalance)}>{showBalance?<EyeOff size={16}/>:<Eye size={16}/>} {showBalance?'Hide balance':'Show balance'}</button></div><div className="balance-watermark">C</div></section>
          <section className="quick-actions">{[['Transfer','Transfers',ArrowUpRight],['Deposit','Deposit',ArrowDownLeft],['Statement','Statements',FileText],['Withdraw','Withdraw',Wallet]].map(([label,key,Icon])=><button className="quick-action" key={label} onClick={()=>setModal(key)}><span className="quick-icon"><Icon size={19}/></span><span>{label}</span><ChevronRight size={15}/></button>)}</section>
          <div className="grid-main">
            <section className="panel card-panel"><div className="section-head"><div><h3>Debit card</h3><p className="muted">Your everyday card</p></div><button className="text-btn" onClick={()=>setPage('Debit card')}>Manage card <ChevronRight size={15}/></button></div>
              <div className={`bank-card ${flipped?'is-flipped':''}`} onClick={()=>setFlipped(!flipped)} role="button" tabIndex="0" onKeyDown={e=>e.key==='Enter'&&setFlipped(!flipped)}>
                {!flipped?<div className="card-face"><div className="card-brand">cedarstone <span>VISA</span></div><div className="chip"></div><div className="card-number">•••• &nbsp;•••• &nbsp;•••• &nbsp;5632</div><div className="card-bottom"><div><small>CARDHOLDER</small><strong>DENNIS BYLINA</strong></div><div><small>EXPIRES</small><strong>12/29</strong></div></div><div className="tap-mark">)))</div></div>:<div className="card-face card-back"><div className="magnetic"></div><div className="signature"><span>AUTHORIZED SIGNATURE</span><b>•••</b></div><div className="back-copy">For assistance, use the support section in your account.</div><div className="card-brand"><span>VISA</span></div></div>}
              </div><div className="flip-hint">↻ Click card to {flipped?'view front':'view back'}</div>
            </section>
            <section className="panel summary-panel"><div className="section-head"><div><h3>Account summary</h3><p className="muted">Your account at a glance</p></div><MoreHorizontal size={20}/></div>
              <div className="summary-list"><div><span>Total balance</span><strong>{showBalance?money(500000):'••••••'}</strong></div><div><span>Fees and charges</span><strong>$75.00</strong></div><div><span>Pending activity</span><strong className="pending-text">$5,000.00</strong></div><div><span>Card type</span><strong>Visa Debit</strong></div><div><span>Card expires</span><strong>12/2029</strong></div></div>
            </section>
          </div>
          <section className="panel transactions"><div className="section-head"><div><h3>Transaction history</h3><p className="muted">Recent account activity</p></div><button className="text-btn" onClick={()=>setPage('Statements')}>View statements <ChevronRight size={15}/></button></div>
            <div className="table-wrap"><table><thead><tr><th>DESCRIPTION</th><th>DATE</th><th>STATUS</th><th className="align-right">AMOUNT</th></tr></thead><tbody>
              <tr><td><div className="transaction-name"><span className="tx-icon"><Wallet size={17}/></span><div><strong>Account opening</strong><small>Account setup entry</small></div></div></td><td>Dec 01, 2026</td><td><span className="status posted">Recorded</span></td><td className="align-right amount-negative">−$5,000.00</td></tr>
              <tr><td><div className="transaction-name"><span className="tx-icon"><ShieldCheck size={17}/></span><div><strong>Debit card insurance</strong><small>Card service entry</small></div></div></td><td>Dec 02, 2026</td><td><span className="status posted">Recorded</span></td><td className="align-right amount-negative">−$75.00</td></tr>
              <tr><td><div className="transaction-name"><span className="tx-icon"><LockKeyhole size={17}/></span><div><strong>Account activation</strong><small>Awaiting review · no payment requested</small></div></div></td><td>Dec 11, 2026</td><td><span className="status pending">Pending</span></td><td className="align-right pending-text">$5,000.00</td></tr>
              <tr><td><div className="transaction-name"><span className="tx-icon"><ArrowDownLeft size={17}/></span><div><strong>Initial account funding</strong><small>Opening balance entry</small></div></div></td><td>Dec 01, 2026</td><td><span className="status posted">Recorded</span></td><td className="align-right amount-positive">+$500,000.00</td></tr>
            </tbody></table></div>
            <div className="notice"><AlertCircle size={18}/><div><strong>Transfers and withdrawals are unavailable</strong><p>This classroom interface does not process external transfers, deposits, or withdrawals. No account activation payment is required.</p></div></div>
          </section>
          <div className="footer-line">Member since December 2026 <span>·</span> Account information is simulated for this project</div>
        </>: page==='Debit card'? <><div className="page-title"><span className="eyebrow">PAYMENTS</span><h1>Debit card</h1><p className="muted">View your card details and card controls.</p></div><section className="panel card-page"><div><h3>Your Cedarstone Visa Debit</h3><p className="muted">Click the card to flip it and view the reverse.</p><div className={`bank-card large ${flipped?'is-flipped':''}`} onClick={()=>setFlipped(!flipped)}>{!flipped?<div className="card-face"><div className="card-brand">cedarstone <span>VISA</span></div><div className="chip"></div><div className="card-number">•••• &nbsp;•••• &nbsp;•••• &nbsp;5632</div><div className="card-bottom"><div><small>CARDHOLDER</small><strong>DENNIS BYLINA</strong></div><div><small>EXPIRES</small><strong>12/29</strong></div></div></div>:<div className="card-face card-back"><div className="magnetic"></div><div className="signature"><span>AUTHORIZED SIGNATURE</span><b>•••</b></div><div className="back-copy">For assistance, use the support section in your account.</div><div className="card-brand"><span>VISA</span></div></div>}</div></div><div className="card-details"><h3>Card details</h3><div><span>Cardholder</span><b>Dennis Bylina</b></div><div><span>Card number</span><b>•••• •••• •••• 5632</b></div><div><span>Card type</span><b>Visa Debit</b></div><div><span>Expiry date</span><b>12/2029</b></div><div><span>Status</span><b className="pending-text">Not issued · sample details</b></div><button className="secondary" onClick={()=>setModal('Card controls')}>Card controls</button></div></section></>
        : page==='Security'? <><div className="page-title"><span className="eyebrow">PROTECTION</span><h1>Security</h1><p className="muted">Manage the security settings for this interface.</p></div><section className="panel settings-panel">{[['Password','Update your sign-in password',LockKeyhole],['Two-step verification','Add another layer of account security',Smartphone],['Biometric sign-in','Fingerprint and device sign-in',Fingerprint],['Login alerts','Receive alerts about sign-in activity',Bell]].map(([t,d,I])=><div className="setting-row"><span className="setting-icon"><I size={19}/></span><div><strong>{t}</strong><p>{d}</p></div><button className="secondary small" onClick={()=>setModal(t)}>Manage</button></div>)}</section></>
        : page==='Settings'? <><div className="page-title"><span className="eyebrow">PREFERENCES</span><h1>Settings</h1><p className="muted">Customize your account experience.</p></div><section className="panel settings-panel">{[['Personal preferences','Language, time zone and display'],['Notifications','Choose which alerts you receive'],['Privacy','Review your privacy preferences'],['Help and support','Get help with your account']].map(([t,d])=><div className="setting-row"><span className="setting-icon"><Settings size={19}/></span><div><strong>{t}</strong><p>{d}</p></div><button className="secondary small" onClick={()=>setModal(t)}>Open</button></div>)}</section></>
        : page==='Account information'? <><div className="page-title"><span className="eyebrow">PROFILE</span><h1>Account information</h1><p className="muted">Your personal and account details.</p></div><section className="panel info-panel"><div className="info-head"><div className="avatar big">DB</div><div><h3>Dennis Bylina</h3><p className="muted">Personal banking customer</p></div></div><div className="info-grid">{[['Full name','Dennis Bylina'],['Account number','0847 2910 5632'],['Routing number','000000000 (sample)'],['Account type','Checking'],['Currency','USD'],['Member since','December 2026'],['Email address','dennis.bylina@example.com'],['Account status','Sample profile']].map(([a,b])=><div><span>{a}</span><strong>{b}</strong></div>)}</div><button className="secondary" onClick={copyAccount}><Copy size={15}/>{copied?'Copied':'Copy account number'}</button></section></>
        : <><div className="page-title"><span className="eyebrow">ACCOUNT ACTIVITY</span><h1>{page}</h1><p className="muted">Review your account activity and records.</p></div><section className="panel"><div className="empty-state"><div className="empty-icon"><FileText size={25}/></div><h3>{page} are not available here</h3><p>This is a front-end classroom interface. No real transactions can be initiated or received.</p><button className="primary" onClick={()=>setPage('Overview')}>Back to overview</button></div></section></>}
      </div>
    </main>
    {modal && <div className="modal-overlay" onClick={()=>setModal('')}><div className="modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setModal('')}><X size={19}/></button><div className="modal-icon"><LockKeyhole size={23}/></div><span className="eyebrow">ACCOUNT NOTICE</span><h2>{modal}</h2><p>Account activity is unavailable in this classroom interface. This project does not connect to a bank or process real deposits, transfers, statements, or withdrawals.</p><div className="modal-info"><AlertCircle size={18}/><span>No external transfer has been made. No account activation fee or payment is required.</span></div><button className="primary full" onClick={()=>setModal('')}>I understand</button></div></div>}
  </div>;
}
createRoot(document.getElementById('root')).render(<App/>);
