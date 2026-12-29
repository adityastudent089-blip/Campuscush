import { useEffect, useMemo, useState } from 'react'
import { NavLink, Routes, Route, useLocation } from 'react-router-dom'
import {
  Heart, Compass, MessageCircle, Sparkles, UserRound, Settings, Search,
  Bell, ChevronDown, SlidersHorizontal, MapPin, GraduationCap, MoreHorizontal,
  Flame, Plus, Send, Image as ImageIcon, Smile, Bookmark, ShieldCheck,
  Moon, Sun, Menu, X, ArrowUpRight, HeartHandshake, MessageSquareText,
  CircleHelp, LogOut, Check, Filter, Camera, Pencil, Instagram, Coffee,
  Music2, Plane, Clapperboard, Gamepad2, BookOpen, PartyPopper, LockKeyhole
} from 'lucide-react'

const photo = (id, w=700) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`

const people = [
  { id: 1, name: 'Aarav Mehta', age: 21, course: 'Computer Science · 3rd year', distance: '0.8 km away', match: 96, bio: 'Building things, collecting playlists and looking for the best chai on campus.', interests: ['Photography', 'Music', 'Travel'], image: photo('photo-1500648767791-00dcc994a43e'), online: true },
  { id: 2, name: 'Ananya Sharma', age: 20, course: 'Design · 2nd year', distance: '1.2 km away', match: 92, bio: 'A little artsy, a little chaotic. Always up for a spontaneous plan.', interests: ['Art', 'Movies', 'Coffee'], image: photo('photo-1534528741775-53994a69daeb'), online: true },
  { id: 3, name: 'Rohan Kapoor', age: 22, course: 'Mechanical · 4th year', distance: '1.5 km away', match: 89, bio: 'Gym in the morning, guitar at night. Somewhere in between: good conversations.', interests: ['Fitness', 'Music', 'Gaming'], image: photo('photo-1506794778202-cad84cf45f1d'), online: false },
  { id: 4, name: 'Isha Verma', age: 21, course: 'Business · 3rd year', distance: '2.1 km away', match: 87, bio: 'Bookstore dates > fancy dinners. Tell me your most controversial food opinion.', interests: ['Books', 'Food', 'Travel'], image: photo('photo-1524504388940-b1c1722653e1'), online: true },
  { id: 5, name: 'Kabir Singh', age: 20, course: 'Electronics · 2nd year', distance: '2.4 km away', match: 84, bio: 'Football, late-night coding and terrible puns. In that order.', interests: ['Football', 'Coding', 'Movies'], image: photo('photo-1504257432389-52343af06ae3'), online: false },
  { id: 6, name: 'Meera Nair', age: 22, course: 'Psychology · 4th year', distance: '2.8 km away', match: 82, bio: 'I ask too many questions and make a mean iced latte.', interests: ['Coffee', 'Books', 'Music'], image: photo('photo-1529139574466-a303027c1d8b'), online: true },
]

const initialConfessions = [
  { id: 1, tag: 'CRUSHES', time: '12 min ago', text: 'To the person who always sits by the window in the library: your smile genuinely makes my day. Maybe one day I’ll say hi. 🌷', likes: 128, comments: 24, color: 'peach' },
  { id: 2, tag: 'COLLEGE LIFE', time: '38 min ago', text: 'Is it just me or does the campus look 10x prettier after it rains? The walk back from the canteen today was a whole movie scene.', likes: 86, comments: 12, color: 'lavender' },
  { id: 3, tag: 'FRIENDSHIP', time: '1 hr ago', text: 'Shoutout to the random group of people who adopted me during orientation. You made this place feel like home. 💛', likes: 64, comments: 9, color: 'mint' },
]

const chats = [
  { id: 1, name: 'Ananya Sharma', message: 'Haha, that is actually so true 😂', time: '2m', unread: 2, image: people[1].image, online: true },
  { id: 2, name: 'Aarav Mehta', message: 'Are we still on for coffee?', time: '1h', unread: 0, image: people[0].image, online: true },
  { id: 3, name: 'Isha Verma', message: 'Sent you a playlist 🎧', time: '3h', unread: 0, image: people[3].image, online: false },
  { id: 4, name: 'Meera Nair', message: 'You: That sounds like a plan!', time: '1d', unread: 0, image: people[5].image, online: false },
]

function Avatar({ src, size = 'md', online = false }) {
  return <span className={`avatar avatar-${size}`}>
    <img src={src} alt="" />
    {online && <i className="online-dot" />}
  </span>
}

function Sidebar({ mobileOpen, setMobileOpen, onToggleTheme, dark }) {
  const nav = [
    { label: 'Discover', to: '/', icon: Compass },
    { label: 'My matches', to: '/matches', icon: Heart, badge: '4' },
    { label: 'Messages', to: '/messages', icon: MessageCircle, badge: '2' },
    { label: 'Confessions', to: '/confessions', icon: Sparkles },
  ]
  return <>
    {mobileOpen && <button className="mobile-scrim" onClick={() => setMobileOpen(false)} aria-label="Close menu" />}
    <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
      <div className="brand-row">
        <div className="brand-mark"><Heart size={19} fill="white" strokeWidth={2.5} /></div>
        <span className="brand-name">campus<span>crush</span><b>.</b></span>
        <button className="icon-btn mobile-close" onClick={() => setMobileOpen(false)}><X size={19}/></button>
      </div>
      <div className="campus-pill"><span className="campus-pulse" /> SLIET · CAMPUS COMMUNITY</div>
      <div className="side-label">MENU</div>
      <nav className="side-nav">
        {nav.map(({ label, to, icon: Icon, badge }) => <NavLink key={to} to={to} end={to === '/'} onClick={() => setMobileOpen(false)} className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
          <Icon size={19} strokeWidth={2} /><span>{label}</span>{badge && <small>{badge}</small>}
        </NavLink>)}
      </nav>
      <div className="side-divider" />
      <div className="side-label">YOUR SPACE</div>
      <NavLink to="/profile" onClick={() => setMobileOpen(false)} className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}><UserRound size={19}/><span>My profile</span></NavLink>
      <NavLink to="/settings" onClick={() => setMobileOpen(false)} className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}><Settings size={19}/><span>Settings</span></NavLink>
      <div className="sidebar-bottom">
        <div className="sidebar-promo">
          <div className="promo-spark"><Sparkles size={17}/></div>
          <strong>Good connections<br/>start with a hello.</strong>
          <span>Your next campus story is waiting.</span>
          <button onClick={() => { window.location.href = '/' }}>Explore people <ArrowUpRight size={14}/></button>
          <div className="promo-orb orb-one"/><div className="promo-orb orb-two"/>
        </div>
        <button className="theme-toggle" onClick={onToggleTheme}>
          <span className="theme-icon">{dark ? <Sun size={17}/> : <Moon size={17}/>}</span>
          <span>{dark ? 'Light mode' : 'Dark mode'}</span>
          <span className={`switch ${dark ? 'switch-on' : ''}`}><i/></span>
        </button>
        <div className="sidebar-user">
          <Avatar src={photo('photo-1535713875002-d1d0cf377f2e')} size="sm"/>
          <div><strong>Aditya Dubey</strong><span>Student account</span></div>
          <button className="icon-btn"><MoreHorizontal size={19}/></button>
        </div>
      </div>
    </aside>
  </>
}

function Header({ title, subtitle, setMobileOpen }) {
  return <header className="topbar">
    <button className="icon-btn mobile-menu" onClick={() => setMobileOpen(true)}><Menu size={21}/></button>
    <div className="page-heading"><h1>{title}</h1><p>{subtitle}</p></div>
    <div className="top-actions">
      <label className="top-search"><Search size={17}/><input placeholder="Search people, interests..." /><kbd>⌘ K</kbd></label>
      <button className="notification-btn" aria-label="Notifications"><Bell size={19}/><i/></button>
      <div className="top-profile"><Avatar src={photo('photo-1535713875002-d1d0cf377f2e')} size="sm"/><ChevronDown size={15}/></div>
    </div>
  </header>
}

function SectionTitle({ eyebrow, title, action, onAction }) {
  return <div className="section-title"><div>{eyebrow && <span className="eyebrow">{eyebrow}</span>}<h2>{title}</h2></div>{action && <button className="text-action" onClick={onAction}>{action} <ArrowUpRight size={15}/></button>}</div>
}

function PersonCard({ person, liked, onLike, onPass }) {
  return <article className="person-card">
    <div className="person-photo">
      <img src={person.image} alt={person.name}/>
      <div className="photo-top"><span className="match-pill"><Sparkles size={12}/> {person.match}% match</span><button className="photo-more"><MoreHorizontal size={19}/></button></div>
      {person.online && <span className="online-label"><i/> Online now</span>}
      <div className="person-gradient"/>
      <div className="person-info"><h3>{person.name}, {person.age}</h3><p><GraduationCap size={14}/> {person.course}</p><span><MapPin size={13}/> {person.distance}</span></div>
    </div>
    <div className="person-card-body">
      <p className="person-bio">{person.bio}</p>
      <div className="interest-list">{person.interests.map((interest) => <span key={interest}>{interest}</span>)}</div>
      <div className="person-actions"><button className="pass-btn" onClick={() => onPass(person.id)}>Pass</button><button className={`like-btn ${liked ? 'liked' : ''}`} onClick={() => onLike(person.id)}><Heart size={17} fill={liked ? 'currentColor' : 'none'}/>{liked ? 'Liked' : 'Like'}</button></div>
    </div>
  </article>
}

function RightRail({ likedCount }) {
  return <aside className="right-rail">
    <section className="rail-card profile-completion">
      <div className="rail-card-heading"><span>YOUR PROFILE</span><span className="completion-number">80%</span></div>
      <div className="progress-track"><i/></div>
      <p>You're almost there! Complete your profile to get better matches.</p>
      <a href="/profile">Complete profile <ArrowUpRight size={14}/></a>
    </section>
    <section className="rail-card">
      <div className="rail-card-heading"><h3>People online <span className="live-dot"/></h3><button className="dots-btn"><MoreHorizontal size={18}/></button></div>
      <div className="online-list">{people.filter(p => p.online).slice(0,4).map(p => <div className="online-person" key={p.id}><Avatar src={p.image} size="sm" online/><div><strong>{p.name}</strong><span>{p.course.split(' · ')[0]}</span></div><button className="mini-chat"><MessageCircle size={15}/></button></div>)}</div>
      <button className="rail-link">See who's around <ArrowUpRight size={14}/></button>
    </section>
    <section className="rail-card campus-card">
      <div className="campus-art"><div className="campus-heart"><Heart fill="currentColor" size={26}/></div><span className="art-star star-a">✳</span><span className="art-star star-b">✦</span><span className="art-dot"/></div>
      <span className="eyebrow">A LITTLE REMINDER</span><h3>Real connections,<br/>real campus stories.</h3><p>Be kind, be curious, and let things happen naturally.</p>
    </section>
    <div className="rail-footer">Made for campus, with <Heart size={12} fill="currentColor"/> · <a href="/settings">Safety & privacy</a></div>
  </aside>
}

function Discover({ liked, setLiked, setToast, setMobileOpen }) {
  const [filter, setFilter] = useState('For you')
  const [search, setSearch] = useState('')
  const [showFilters, setShowFilters] = useState(false)
  const filtered = useMemo(() => people.filter(p => `${p.name} ${p.course} ${p.interests.join(' ')}`.toLowerCase().includes(search.toLowerCase())), [search])
  const like = id => { setLiked(old => old.includes(id) ? old.filter(x => x !== id) : [...old, id]); setToast(liked.includes(id) ? 'Like removed' : 'You liked a profile 💗') }
  const pass = () => setToast('Profile skipped')
  return <div className="page-layout">
    <main className="main-content">
      <div className="welcome-banner">
        <div className="welcome-copy"><span className="welcome-kicker"><Sparkles size={13}/> YOUR CAMPUS, YOUR PEOPLE</span><h2>Find your kind<br/>of <em>connection.</em></h2><p>Good conversations, unexpected connections, and maybe a little butterflies.</p><div className="welcome-stats"><span><strong>1.2k+</strong> students</span><i/><span><strong>86</strong> online now</span></div></div>
        <div className="welcome-visual"><div className="visual-blob"/><div className="floating-heart heart-one">♥</div><div className="floating-heart heart-two">♥</div><div className="hero-photo hero-photo-one"><img src={people[1].image} alt="Student"/></div><div className="hero-photo hero-photo-two"><img src={people[0].image} alt="Student"/></div><div className="hero-note"><Sparkles size={14}/> 96% compatible</div><div className="hero-sticker">meet cute<br/>moments ✿</div></div>
      </div>
      <div className="discovery-toolbar">
        <div className="filter-tabs">{['For you', 'Nearby', 'New here'].map(t => <button key={t} className={filter === t ? 'selected' : ''} onClick={() => setFilter(t)}>{t}</button>)}</div>
        <div className="toolbar-right"><label className="discover-search"><Search size={15}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Find someone..."/></label><button className={`filter-button ${showFilters ? 'filter-active' : ''}`} onClick={() => setShowFilters(!showFilters)}><SlidersHorizontal size={16}/> Filters</button></div>
      </div>
      {showFilters && <div className="filter-panel"><span>Looking for</span><button>Relationship</button><button>Friendship</button><button>Something casual</button><span className="filter-note">Demo filters · preferences will be saved to your profile later.</span></div>}
      <SectionTitle eyebrow="A GOOD PLACE TO START" title="People you might like" action="See all" onAction={() => setToast('You are viewing all suggested profiles')}/>
      <div className="people-grid">{filtered.slice(0,4).map(person => <PersonCard key={person.id} person={person} liked={liked.includes(person.id)} onLike={like} onPass={pass}/>)}</div>
      {filtered.length === 0 && <div className="empty-state"><Search size={25}/><h3>No students found</h3><p>Try searching for a different name or interest.</p></div>}
      <div className="bottom-discovery"><span>That's everyone for now ✨</span><p>New faces and fresh connections are added all the time.</p></div>
    </main>
    <RightRail likedCount={liked.length}/>
  </div>
}

function Matches({ liked, setToast }) {
  const matched = people.filter(p => [1,2,4,6].includes(p.id))
  return <div className="page-layout"><main className="main-content inner-page">
    <div className="page-intro-card match-intro"><div><span className="welcome-kicker"><Heart size={13}/> THE GOOD PART</span><h2>It's a <em>match!</em></h2><p>Every great connection starts somewhere. Here's where yours could go.</p></div><div className="match-intro-icon"><HeartHandshake size={65}/><span>✦</span></div></div>
    <div className="match-summary"><div><strong>04</strong><span>Mutual matches</span></div><div><strong>12</strong><span>People who liked you</span></div><div><strong>{liked.length.toString().padStart(2,'0')}</strong><span>Your likes</span></div></div>
    <SectionTitle eyebrow="YOUR PEOPLE" title="Your connections"/>
    <div className="matches-grid">{matched.map((p,i)=><article className="match-card" key={p.id}><div className="match-card-photo"><img src={p.image} alt={p.name}/><span className="match-score"><Sparkles size={12}/>{p.match}% match</span><button className="heart-save" onClick={()=>setToast('Profile saved')}><Bookmark size={17}/></button></div><div className="match-card-content"><div><h3>{p.name}, {p.age}</h3><p>{p.course}</p></div><span className="match-date">Matched {i===0?'today':`${i+1} days ago`}</span><button className="primary-wide" onClick={()=>setToast(`Opening chat with ${p.name}…`)}><MessageCircle size={16}/> Say hello</button></div></article>)}</div>
  </main><RightRail/></div>
}

function Confessions({ confessions, setConfessions, setToast }) {
  const [text, setText] = useState('')
  const [category, setCategory] = useState('CRUSHES')
  const [likedPosts, setLikedPosts] = useState([])
  const [composerOpen, setComposerOpen] = useState(false)
  const submit = e => { e.preventDefault(); if (!text.trim()) return; setConfessions([{id:Date.now(),tag:category,time:'just now',text:text.trim(),likes:0,comments:0,color:'lavender'},...confessions]);setText('');setComposerOpen(false);setToast('Your confession has been posted anonymously ✨') }
  const toggleLike = id => setLikedPosts(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id])
  return <div className="confession-layout"><main className="main-content inner-page">
    <div className="page-intro-card confession-intro"><div><span className="welcome-kicker"><Sparkles size={13}/> THE CAMPUS WALL</span><h2>Say it <em>secretly.</em></h2><p>Little thoughts, big feelings, and stories that deserve to be heard. Your identity stays private to other students.</p><button className="primary-btn" onClick={()=>setComposerOpen(!composerOpen)}><Plus size={17}/> Share a confession</button></div><div className="confession-illustration"><div className="confetti c1">✳</div><div className="confetti c2">✦</div><div className="letter-card"><Heart size={26} fill="currentColor"/><span>dear<br/>campus...</span></div><div className="confession-orb"/></div></div>
    {composerOpen && <form className="composer-card" onSubmit={submit}><div className="composer-heading"><div className="anon-avatar"><LockKeyhole size={17}/></div><div><strong>Posting anonymously</strong><span>Your name won't appear on this post.</span></div><button type="button" className="icon-btn" onClick={()=>setComposerOpen(false)}><X size={18}/></button></div><textarea value={text} onChange={e=>setText(e.target.value)} maxLength={500} placeholder="What's on your mind? Let it out..." required/><div className="composer-bottom"><select value={category} onChange={e=>setCategory(e.target.value)}><option>CRUSHES</option><option>COLLEGE LIFE</option><option>FRIENDSHIP</option><option>RANDOM THOUGHTS</option></select><span>{text.length}/500</span><button className="primary-btn" type="submit" disabled={!text.trim()}>Post confession <Send size={15}/></button></div></form>}
    <div className="confession-feed-head"><SectionTitle eyebrow="NO NAMES, JUST FEELINGS" title="The confession wall"/><div className="feed-tabs"><button className="active">Latest</button><button onClick={()=>setToast('Showing popular confessions')}>Popular <Flame size={13}/></button></div></div>
    <div className="confession-feed">{confessions.map(post=><article className={`confession-card ${post.color}`} key={post.id}><div className="confession-card-top"><div className="anon-avatar"><LockKeyhole size={16}/></div><div><strong>Anonymous student</strong><span>{post.time}</span></div><span className="confession-tag">{post.tag}</span><button className="dots-btn"><MoreHorizontal size={19}/></button></div><p className="confession-text">{post.text}</p><div className="confession-card-bottom"><button className={likedPosts.includes(post.id)?'post-liked':''} onClick={()=>toggleLike(post.id)}><Heart size={17} fill={likedPosts.includes(post.id)?'currentColor':'none'}/>{post.likes+(likedPosts.includes(post.id)?1:0)} likes</button><button onClick={()=>setToast('Comments will be available when backend is connected')}><MessageSquareText size={17}/>{post.comments} comments</button><button className="share-post" onClick={()=>setToast('Share link copied (demo)')}><ArrowUpRight size={16}/> Share</button></div></article>)}</div>
  </main><aside className="confession-aside"><section className="rail-card"><div className="rail-card-heading"><h3>Community guidelines</h3><ShieldCheck size={18} className="guideline-icon"/></div><p>Keep this space kind, safe and respectful. A few things to remember:</p><ul className="guideline-list"><li><Check size={14}/> Respect everyone's privacy</li><li><Check size={14}/> No names or identifying details</li><li><Check size={14}/> Be kind, even when you disagree</li><li><Check size={14}/> Report anything that feels unsafe</li></ul><button className="rail-link" onClick={()=>setToast('Community guidelines opened')}>Read all guidelines <ArrowUpRight size={14}/></button></section><section className="rail-card anonymous-note"><div className="anon-big"><LockKeyhole size={22}/></div><h3>Your secret is safe here.</h3><p>Confessions are anonymous to other students. Please don't include personal details that could identify you or someone else.</p></section></aside></div>
}

function Messages({ setToast }) {
  const [active, setActive] = useState(chats[0])
  const [draft, setDraft] = useState('')
  const [messages, setMessages] = useState([{from:'them',text:'Hey! I saw you’re into indie music too 🎧'},{from:'me',text:'Yess! Always looking for new recommendations.'},{from:'them',text:'You should listen to The Local Train if you haven’t already.'},{from:'me',text:'Haha, that is actually so true 😂'}])
  const send = e => {e.preventDefault();if(!draft.trim())return;setMessages([...messages,{from:'me',text:draft.trim()}]);setDraft('')}
  return <div className="chat-shell">
    <aside className="chat-list"><div className="chat-list-heading"><div><span className="eyebrow">STAY CONNECTED</span><h2>Messages</h2></div><button className="icon-btn"><Pencil size={18}/></button></div><label className="chat-search"><Search size={16}/><input placeholder="Search conversations"/></label><div className="chat-tabs"><button className="active">All <span>4</span></button><button>Unread</button></div>{chats.map(c=><button key={c.id} onClick={()=>setActive(c)} className={`chat-preview ${active.id===c.id?'chat-active':''}`}><Avatar src={c.image} size="lg" online={c.online}/><span className="chat-preview-copy"><strong>{c.name}</strong><span>{c.message}</span></span><span className="chat-preview-meta"><small>{c.time}</small>{c.unread>0&&<i>{c.unread}</i>}</span></button>)}</aside>
    <section className="chat-window"><div className="chat-window-head"><div className="chat-person"><Avatar src={active.image} size="md" online={active.online}/><div><strong>{active.name}</strong><span>{active.online?'Active now':'Last seen recently'}</span></div></div><div className="chat-head-actions"><button className="icon-btn" onClick={()=>setToast('Voice call is a future feature')}><MessageCircle size={18}/></button><button className="icon-btn"><MoreHorizontal size={20}/></button></div></div><div className="chat-date"><span>TODAY</span></div><div className="messages-area">{messages.map((m,i)=><div key={i} className={`message-row ${m.from==='me'?'mine':''}`}>{m.from==='them'&&<Avatar src={active.image} size="xs"/>}<div className="message-bubble">{m.text}<small>{i===messages.length-1?'Just now':i===0?'10:32 AM':'10:34 AM'}</small></div></div>)}</div><form className="message-composer" onSubmit={send}><button type="button" className="icon-btn" onClick={()=>setToast('Photo sharing will be available soon')}><Plus size={20}/></button><input value={draft} onChange={e=>setDraft(e.target.value)} placeholder="Write a message..."/><button type="button" className="icon-btn emoji-btn" onClick={()=>setDraft(d=>d+' 😊')}><Smile size={19}/></button><button className="send-btn" type="submit"><Send size={17}/></button></form><div className="chat-safety"><LockKeyhole size={12}/> Your conversations are private</div></section>
  </div>
}

function Profile({ setToast }) {
  return <div className="profile-page"><div className="profile-cover"><div className="cover-shape shape-one"/><div className="cover-shape shape-two"/><span className="cover-label">A LITTLE ABOUT ME</span><button className="cover-edit" onClick={()=>setToast('Profile editor is a demo for now')}><Pencil size={14}/> Edit profile</button></div><div className="profile-main"><div className="profile-identity"><Avatar src={photo('photo-1535713875002-d1d0cf377f2e',400)} size="profile"/><div><h2>Aditya Dubey, 21 <ShieldCheck size={18}/></h2><p><GraduationCap size={15}/> Computer Science · 3rd year <span>·</span> <MapPin size={14}/> SLIET, Longowal</p></div><span className="profile-complete">80% complete</span></div><div className="profile-columns"><section className="profile-box"><span className="eyebrow">MY STORY</span><h3>Hey, I'm Aditya! 👋</h3><p>Developer by day, music explorer by night. I love building cool things, discovering new cafés and having conversations that go on longer than planned.</p><button className="subtle-edit" onClick={()=>setToast('Bio editor coming soon')}><Pencil size={14}/> Edit bio</button></section><section className="profile-box"><span className="eyebrow">THINGS I LOVE</span><h3>My interests</h3><div className="profile-interests">{[['Music',Music2],['Coffee',Coffee],['Travel',Plane],['Movies',Clapperboard],['Gaming',Gamepad2],['Reading',BookOpen]].map(([x,I])=><span key={x}><I size={14}/>{x}</span>)}</div><button className="subtle-edit" onClick={()=>setToast('Interest editor coming soon')}><Plus size={14}/> Add interests</button></section></div></div></div>
}

function SettingsPage({ dark, onToggleTheme, setToast }) {
  return <div className="settings-page inner-page"><div className="settings-intro"><span className="eyebrow">MAKE IT YOURS</span><h2>Settings</h2><p>Manage your account, preferences and privacy.</p></div><section className="settings-card"><h3>Appearance</h3><div className="setting-row"><div className="setting-icon"><Moon size={18}/></div><div><strong>Dark mode</strong><span>Choose a look that's easy on your eyes.</span></div><button className={`switch ${dark?'switch-on':''}`} onClick={onToggleTheme}><i/></button></div></section><section className="settings-card"><h3>Privacy & safety</h3>{[['Profile visibility','Control who can discover your profile.'],['Who can message me','Choose who can start a conversation.'],['Blocked accounts','Manage people you have blocked.']].map(([a,b])=><button className="setting-row setting-click" key={a} onClick={()=>setToast(`${a} settings will be available soon`)}><div className="setting-icon"><LockKeyhole size={18}/></div><div><strong>{a}</strong><span>{b}</span></div><ArrowUpRight size={17}/></button>)}</section><section className="settings-card"><h3>Account</h3><button className="setting-row setting-click" onClick={()=>setToast('Account verification will be connected to backend')}><div className="setting-icon"><ShieldCheck size={18}/></div><div><strong>Student verification</strong><span>Verify your college email address.</span></div><span className="pending-tag">PENDING</span></button></section></div>
}

export default function App() {
  const [showIntro, setShowIntro] = useState(true)

useEffect(() => {
  const timer = setTimeout(() => {
    setShowIntro(false)
  }, 2200)

  return () => clearTimeout(timer)
}, [])
  const [liked, setLiked] = useState([2])
  const [confessions, setConfessions] = useState(initialConfessions)
  const [dark, setDark] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [toast, setToast] = useState('')
  const location = useLocation()
  const titles = {
    '/': ['Discover', 'A little hello can go a long way.'],
    '/matches': ['My matches', 'Look who you have something in common with.'],
    '/confessions': ['Confessions', 'Some things are easier when they’re anonymous.'],
    '/messages': ['Messages', 'Good conversations start here.'],
    '/profile': ['My profile', 'Show the campus what makes you, you.'],
    '/settings': ['Settings', 'Your space, your rules.'],
  }
  const [title, subtitle] = titles[location.pathname] || titles['/']
  const notify = message => { setToast(message); window.clearTimeout(window.__campusToast); window.__campusToast = window.setTimeout(()=>setToast(''),2800) }
   return (
  <>
    {showIntro && (
      <div className="intro-screen">
        <div className="intro-logo">
          <div className="intro-heart">
            <Heart size={34} fill="white" strokeWidth={2.5} />
          </div>

          <h1>
            campus<span>crush</span><b>.</b>
          </h1>

          <p>Your campus. Your people.</p>
        </div>
      </div>
    )}

    <div className={`app-shell ${dark ? 'dark' : ''}`}>
    <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} dark={dark} onToggleTheme={()=>setDark(!dark)}/>
    <div className="app-main"><Header title={title} subtitle={subtitle} setMobileOpen={setMobileOpen}/>
      <div className="content-wrap"><Routes>
        <Route path="/" element={<Discover liked={liked} setLiked={setLiked} setToast={notify}/>}/>
        <Route path="/matches" element={<Matches liked={liked} setToast={notify}/>}/>
        <Route path="/confessions" element={<Confessions confessions={confessions} setConfessions={setConfessions} setToast={notify}/>}/>
        <Route path="/messages" element={<Messages setToast={notify}/>}/>
        <Route path="/profile" element={<Profile setToast={notify}/>}/>
        <Route path="/settings" element={<SettingsPage dark={dark} onToggleTheme={()=>setDark(!dark)} setToast={notify}/>}/>
      </Routes></div>
    </div>
    {toast && <div className="toast"><span><Check size={15}/></span>{toast}</div>}
      </div>
  </>
)
}