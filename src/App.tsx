import { useEffect, useMemo, useState } from 'react';
import Game from './Game';
import { Activity, ArrowRight, CalendarDays, CheckCircle2, ChevronLeft, ChevronRight, HeartHandshake, Menu, Search, ShieldCheck, Stethoscope, Users, Video, X, Mic, Dumbbell, Brain, Smile, Accessibility } from 'lucide-react';

type Professional = { name: string; specialty: string; mode: string; location: string; initials: string; description: string };
const professionals: Professional[] = [
  { name: 'Dra. Maria M.', specialty: 'Psicologia', mode: 'Presencial e online', location: 'Maputo', initials: 'MM', description: 'Acompanhamento psicológico com abordagem humana e confidencial.' },
  { name: 'Dra. Basília Macaringue', specialty: 'Dentista', mode: 'Presencial', location: 'Maputo', initials: 'BM', description: 'Cuidados de saúde oral, prevenção e promoção de um sorriso saudável.' },
  { name: 'Terapeuta Nilucha', specialty: 'Terapeuta da Fala', mode: 'Presencial', location: 'Maputo', initials: 'TF', description: 'Avaliação e acompanhamento da comunicação, linguagem e fala.' },
  { name: 'Profissional da Rede', specialty: 'Terapeuta Ocupacional', mode: 'Presencial', location: 'Maputo', initials: 'TO', description: 'Apoio à autonomia, funcionalidade e participação nas atividades diárias.' },
  { name: 'Profissional da Rede', specialty: 'Fisioterapeuta', mode: 'Presencial', location: 'Maputo', initials: 'FT', description: 'Reabilitação funcional, mobilidade e recuperação física.' },
  { name: 'Profissional da Rede', specialty: 'Psiquiatra', mode: 'Presencial', location: 'Maputo', initials: 'PQ', description: 'Avaliação médica e acompanhamento especializado em saúde mental.' },
  { name: 'Profissional da Rede', specialty: 'Personal Trainer', mode: 'Presencial', location: 'Maputo', initials: 'PT', description: 'Orientação de exercício físico e condicionamento ajustado aos objetivos.' },
];
const categories = ['Psicologia', 'Dentista', 'Terapeuta da Fala', 'Terapeuta Ocupacional', 'Fisioterapeuta', 'Psiquiatra', 'Personal Trainer'];
const categoryIcons = [<HeartHandshake/>, <Smile/>, <Mic/>, <Accessibility/>, <Activity/>, <Brain/>, <Dumbbell/>];
const slides = [
  { image: 'https://images.unsplash.com/photo-1551601651-2a8555f1a136?auto=format&fit=crop&w=1800&q=85', alt: 'Psicóloga em consulta num gabinete acolhedor', title: 'A sua saúde mental importa', caption: 'Encontre apoio psicológico com escuta, respeito e confidencialidade.', professional: 'Psicologia' },
  { image: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1800&q=85', alt: 'Profissional de medicina dentária numa clínica moderna', title: 'Cuide do seu sorriso', caption: 'A saúde oral também faz parte do seu bem-estar e qualidade de vida.', professional: 'Dentista' },
  { image: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1800&q=85', alt: 'Campanha Wellness Care sobre saúde oral com a Dra. Basília Macaringue', title: 'Cuidar do sorriso é cuidar de si', caption: 'Conheça a nossa rede de saúde oral e solicite o seu encaminhamento com a Dra. Basília Macaringue.', professional: 'Dentista' },
  { image: 'https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=1800&q=85', alt: 'Profissional de saúde a acompanhar uma criança', title: 'Comunicar é crescer', caption: 'A terapia da fala pode apoiar a comunicação em diferentes fases da vida.', professional: 'Terapeuta da Fala' },
  { image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1800&q=85', alt: 'Profissional de saúde a orientar um paciente', title: 'Mais autonomia no dia a dia', caption: 'A terapia ocupacional promove funcionalidade, participação e independência.', professional: 'Terapeuta Ocupacional' },
  { image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1800&q=85', alt: 'Sessão de reabilitação física', title: 'Movimento é qualidade de vida', caption: 'A fisioterapia ajuda a recuperar mobilidade e funcionalidade.', professional: 'Fisioterapeuta' },
  { image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1800&q=85', alt: 'Profissional médico em ambiente de consulta', title: 'Acompanhamento especializado', caption: 'Cuidados de saúde mental com avaliação e acompanhamento médico.', professional: 'Psiquiatra' },
  { image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1800&q=85', alt: 'Personal trainer a orientar exercício físico', title: 'Invista no seu bem-estar', caption: 'Construa hábitos activos com orientação ajustada aos seus objectivos.', professional: 'Personal Trainer' },
];
function App() {
  if (window.location.search.includes('jogo') || window.location.pathname.replace(/\\/$/, '') === '/Wellness-care-connect/jogo' || window.location.pathname.replace(/\\/$/, '') === '/jogo') return <Game />;
  const [query, setQuery] = useState('');
  const [active, setActive] = useState('Todas');
  const [showRequest, setShowRequest] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [slide, setSlide] = useState(0);
  useEffect(() => { const timer = window.setInterval(() => setSlide(current => (current + 1) % slides.length), 6000); return () => window.clearInterval(timer); }, []);
  const [form, setForm] = useState({ name: '', phone: '', specialty: 'Psicologia', mode: 'Online', note: '' });
  const filtered = useMemo(() => professionals.filter(p => (active === 'Todas' || p.specialty === active) && (p.name+p.specialty+p.location).toLowerCase().includes(query.toLowerCase())), [active, query]);
  const openRequest = (specialty?: string) => { setForm(f => ({ ...f, specialty: specialty || f.specialty })); setSent(false); setShowRequest(true); };
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
    const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
    if (!supabaseUrl || !supabaseAnonKey) {
      alert('O serviço de pedidos ainda está a ser configurado. Por favor, tente novamente mais tarde.');
      return;
    }
    const professional = professionals.find(p => p.specialty === form.specialty)?.name || 'Equipa Wellness Care';
    try {
      const response = await fetch(`${supabaseUrl}/functions/v1/submit-request`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'apikey': supabaseAnonKey, 'Authorization': `Bearer ${supabaseAnonKey}` },
        body: JSON.stringify({
          name: form.name.trim(),
          phone: form.phone.trim(),
          specialty: form.specialty,
          professional,
          modality: form.mode
        })
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || 'Não foi possível enviar o pedido.');
      setSent(true);
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Falha ao enviar o pedido. Tente novamente.');
    }
  };
  const changeSlide = (direction: number) => setSlide(current => (current + direction + slides.length) % slides.length);
  return <div className="app">
    <header className="header"><a className="brand" href="#inicio"><img src={`${import.meta.env.BASE_URL}images/wellness-logo.svg`} alt="Wellness Care" /></a>
      <button className="mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Abrir menu">{mobileOpen ? <X/> : <Menu/>}</button>
      <nav className={mobileOpen ? 'nav open' : 'nav'}><a href="#inicio" onClick={() => setMobileOpen(false)}>Início</a><a href="#especialidades" onClick={() => setMobileOpen(false)}>Especialidades</a><a href="#profissionais" onClick={() => setMobileOpen(false)}>Profissionais</a><a href="#como-funciona" onClick={() => setMobileOpen(false)}>Como funciona</a><button className="btn btn-small" onClick={() => openRequest()}>Solicitar atendimento</button></nav>
    </header>
    <main>
      <section className="campaign-slider" aria-label="Campanhas Wellness Care">
        <img className="campaign-image" src={slides[slide].image} alt={slides[slide].alt} />
        <button className="slide-arrow slide-prev" onClick={() => changeSlide(-1)} aria-label="Slide anterior"><ChevronLeft/></button>
        <button className="slide-arrow slide-next" onClick={() => changeSlide(1)} aria-label="Próximo slide"><ChevronRight/></button>
        <div className="slide-indicators">{slides.map((item,index)=><button key={item.title} className={index===slide?'active':''} onClick={()=>setSlide(index)} aria-label={'Mostrar slide '+(index+1)}/>)}</div>
      </section>
      <section className="hero" id="inicio"><div className="hero-copy"><div className="eyebrow"><span className="pulse"/> CUIDADO CERTO, LIGAÇÃO HUMANA</div><h1>Encontre o profissional de saúde <em>certo para si.</em></h1><p>Ligamos pessoas a profissionais de saúde independentes. Um processo simples, humano e organizado para encontrar o apoio de que precisa.</p><div className="hero-actions"><button className="btn" onClick={() => document.getElementById('profissionais')?.scrollIntoView({behavior:'smooth'})}>Encontrar profissional <ArrowRight size={17}/></button><a className="text-link" href="#como-funciona">Saiba como funciona</a></div><div className="trust"><span><ShieldCheck size={17}/> Rede de profissionais</span><span><HeartHandshake size={17}/> Encaminhamento acompanhado</span></div></div><div className="hero-art"><div className="art-circle"><div className="art-inner"><HeartHandshake size={76} strokeWidth={1.1}/><span>Bem-estar começa<br/>com uma ligação.</span></div></div><div className="float-card card-top"><span className="float-icon"><CheckCircle2 size={19}/></span><span><b>Ligação de confiança</b><small>Com acompanhamento</small></span></div><div className="float-card card-bottom"><span className="avatar-stack"><i>W</i><i>+</i></span><span><b>Várias especialidades</b><small>Uma rede ao seu alcance</small></span></div></div></section>
      <section className="search-strip"><div><b>Como podemos ajudar?</b><small>Pesquise uma especialidade ou profissional.</small></div><label className="search-box"><Search size={19}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Ex.: Psicologia, Dentista..."/><button onClick={()=>document.getElementById('profissionais')?.scrollIntoView({behavior:'smooth'})}>Pesquisar</button></label></section>
      <section className="section" id="especialidades"><div className="section-heading"><div><div className="eyebrow">CUIDADOS AO SEU ALCANCE</div><h2>Explore as especialidades</h2><p>Encontre a área de acompanhamento que procura.</p></div><a href="#profissionais" className="text-link">Ver profissionais <ArrowRight size={16}/></a></div><div className="category-grid">{categories.map((c,i)=><button className="category" key={c} onClick={()=>{setActive(c);document.getElementById('profissionais')?.scrollIntoView({behavior:'smooth'});}}><span className="category-icon">{categoryIcons[i]}</span><b>{c}</b><ArrowRight size={15}/></button>)}</div></section>
      <section className="section professionals-section" id="profissionais"><div className="section-heading"><div><div className="eyebrow">REDE WELLNESS CARE</div><h2>Profissionais em destaque</h2><p>Conheça algumas das áreas da nossa rede.</p></div><select value={active} onChange={e=>setActive(e.target.value)} aria-label="Filtrar especialidade"><option>Todas</option>{categories.map(c=><option key={c}>{c}</option>)}</select></div><div className="professional-grid">{filtered.length ? filtered.map((p,i)=><article className="professional" key={p.specialty}><div className="professional-top"><div className="professional-avatar">{p.initials}</div><span className="verified"><ShieldCheck size={14}/> Perfil sujeito a validação</span></div><div className="professional-info"><span className="specialty">{p.specialty}</span><h3>{p.name}</h3><p>{p.description}</p><div className="professional-meta"><span><Video size={15}/>{p.mode}</span><span><Activity size={15}/>{p.location}</span></div><button className="outline-btn" onClick={()=>openRequest(p.specialty)}>Solicitar encaminhamento <ArrowRight size={16}/></button></div></article>) : <div className="empty">Não encontrámos resultados. Experimente outra especialidade.</div>}</div><p className="disclaimer">Os perfis sem identificação nominal são áreas disponíveis para encaminhamento, não profissionais já confirmados. Credenciais e disponibilidade devem ser validadas antes da publicação.</p></section>
      <section className="how section" id="como-funciona"><div className="how-intro"><div className="eyebrow">SIMPLES E ACOMPANHADO</div><h2>O caminho para encontrar o apoio certo.</h2><p>A Wellness Care organiza o processo de ligação entre si e profissionais independentes.</p><button className="btn" onClick={()=>openRequest()}>Começar agora <ArrowRight size={17}/></button></div><div className="steps"><div className="step"><span>01</span><div><h3>Escolha a especialidade</h3><p>Indique o tipo de acompanhamento que procura.</p></div></div><div className="step"><span>02</span><div><h3>Envie o seu pedido</h3><p>Partilhe os seus contactos e a modalidade preferida.</p></div></div><div className="step"><span>03</span><div><h3>Fazemos o encaminhamento</h3><p>A equipa administrativa procura uma opção adequada na rede.</p></div></div><div className="step"><span>04</span><div><h3>Receba a confirmação</h3><p>O profissional confirma disponibilidade e os detalhes do atendimento.</p></div></div></div></section>
      <section className="cta"><div><div className="eyebrow">WELLNESS CARE CONNECT</div><h2>Uma ligação pode ser o primeiro passo.</h2><p>Conte-nos o que procura. A nossa equipa ajuda a encaminhar o seu pedido.</p></div><button className="btn btn-light" onClick={()=>openRequest()}>Solicitar atendimento <ArrowRight size={17}/></button></section>
    </main>
    <footer><a className="brand footer-brand" href="#inicio"><img src={`${import.meta.env.BASE_URL}images/wellness-logo.svg`} alt="Wellness Care"/></a><p>Conectamos pessoas a profissionais de saúde independentes.</p><div className="footer-bottom"><span>© {new Date().getFullYear()} Wellness Care. Todos os direitos reservados.</span><a href="mailto:Wellnesscaremoz@gmail.com">Wellnesscaremoz@gmail.com</a><a href="tel:+258834687186">+258 83 468 7186</a></div><small className="legal">A Wellness Care atua na intermediação e gestão administrativa de encaminhamentos. Não é uma clínica nem substitui serviços de emergência. Os atos técnicos e clínicos são da responsabilidade dos profissionais independentes.</small></footer>
    {showRequest && <div className="modal-backdrop" onClick={()=>setShowRequest(false)}><div className="modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setShowRequest(false)} aria-label="Fechar"><X/></button>{sent ? <div className="success"><CheckCircle2 size={48}/><h2>Pedido preparado!</h2><p>O seu pedido foi enviado automaticamente à equipa Wellness Care. Entraremos em contacto consigo em breve.</p><button className="btn" onClick={()=>setShowRequest(false)}>Fechar</button></div> : <><div className="eyebrow">PEDIDO DE ENCAMINHAMENTO</div><h2>Como podemos ajudar?</h2><p className="modal-desc">Preencha os dados. Ao submeter, o pedido será enviado directamente à equipa administrativa da Wellness Care.</p><form onSubmit={submit}><label>Nome completo<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="O seu nome"/></label><label>Telefone<input required value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="+258 ..."/></label><label>Especialidade<select value={form.specialty} onChange={e=>setForm({...form,specialty:e.target.value})}>{categories.map(c=><option key={c}>{c}</option>)}</select></label><label>Modalidade<select value={form.mode} onChange={e=>setForm({...form,mode:e.target.value})}><option>Online</option><option>Presencial</option><option>Indiferente</option></select></label><label>Informação adicional (opcional)<textarea value={form.note} onChange={e=>setForm({...form,note:e.target.value})} placeholder="Não inclua informações clínicas sensíveis nesta fase."/></label><button className="btn submit-btn">Enviar pedido <ArrowRight size={17}/></button><small>Os seus dados de contacto serão enviados à equipa administrativa para encaminhamento. Não inclua informações clínicas sensíveis.</small></form></>}</div></div>}
  </div>;
}
export default App;