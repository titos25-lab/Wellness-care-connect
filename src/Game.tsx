import { useCallback, useEffect, useRef, useState } from 'react';
import { supabase } from './lib/supabase';
import { ArrowLeft, Copy, Crown, RotateCcw, Users, Volume2, Wifi, WifiOff } from 'lucide-react';

const cards = [
  'Casamento','Bicicleta','Aeroporto','Chocolate','Futebol','Praia','Fotografia','Hospital','Professor','Telemóvel',
  'Chuva','Elefante','Dentista','Cabeleireiro','Aniversário','Autocarro','Microfone','Restaurante','Bebé','Montanha',
  'Girafa','Computador','Guarda-chuva','Pipocas','Biblioteca','Avião','Sapato','Relógio','Farmácia','Bombeiro',
  'Coração','Escola','Natal','Médico','Cozinheiro','Banana','Guitarra','Televisão','Elevador','Semáforo',
  'Lua','Sol','Estrela','Peixe','Leão','Macaco','Tartaruga','Borboleta','Abelha','Crocodilo',
  'Chave','Espelho','Escova de dentes','Almofada','Frigorífico','Máquina de lavar','Óculos','Mala','Passaporte','Dinheiro',
  'Dança','Natação','Corrida','Basquetebol','Voleibol','Ciclismo','Yoga','Ginástica','Pintura','Música',
  'Polícia','Advogado','Juiz','Jornalista','Cantor','Actor','Piloto','Agricultor','Engenheiro','Fotógrafo',
  'Pão','Arroz','Pizza','Hambúrguer','Manga','Abacate','Matapa','Camarão','Gelado','Sumo',
  'Igreja','Bíblia','Oração','Pastor','Anjo','Milagre','Esperança','Amizade','Família','Felicidade',
  'Maputo','Moçambique','Comboio','Navio','Barco','Mercado','Hospitalidade','Churrasco','Chinelos','Chapéu'
];

type GameState = { team: 'blue'|'yellow'; scores: { blue:number; yellow:number }; card: string; endsAt: number|null; running: boolean; finished: boolean; turn: 'blue'|'yellow' };
const initial: GameState = { team:'blue', scores:{blue:0,yellow:0}, card:'Carrega em começar', endsAt:null, running:false, finished:false, turn:'blue' };
const randomCard = () => cards[Math.floor(Math.random()*cards.length)];

export default function Game() {
  const [room,setRoom] = useState('');
  const [code,setCode] = useState('');
  const [team,setTeam] = useState<'blue'|'yellow'>('blue');
  const [state,setState] = useState<GameState>(initial);
  const [connected,setConnected] = useState(false);
  const [remaining,setRemaining] = useState(30);
  const [copied,setCopied] = useState(false);
  const channel = useRef<any>(null);
  const stateRef = useRef(state);
  const timer = useRef<number|undefined>(undefined);
  const audio = useRef<AudioContext|null>(null);
  useEffect(()=>{ stateRef.current=state; },[state]);

  const publish = useCallback((next:GameState) => {
    setState(next);
    stateRef.current=next;
    channel.current?.send({type:'broadcast',event:'game',payload:next});
  },[]);

  const connect = useCallback(async (roomCode:string) => {
    if(!supabase){ alert('O jogo em dois celulares precisa da ligação Supabase. Configure VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY.'); return; }
    channel.current?.unsubscribe();
    const ch=supabase.channel('30-segundos-game-'+roomCode,{config:{broadcast:{self:false}}});
    ch.on('broadcast',{event:'game'},({payload}: {payload:GameState})=>{ if(payload){setState(payload);stateRef.current=payload;} });
    ch.subscribe((status:string)=>{
      if(status==='SUBSCRIBED'){
        setConnected(true);
        ch.send({type:'broadcast',event:'request-state',payload:{request:true}});
      }
    });
    ch.on('broadcast',{event:'request-state'},()=>{
      ch.send({type:'broadcast',event:'game',payload:stateRef.current});
    });
    channel.current=ch;
    setRoom(roomCode);
  },[]);

  useEffect(()=>()=>{ channel.current?.unsubscribe(); window.clearInterval(timer.current); audio.current?.close(); },[]);
  useEffect(()=>{
    if(!state.running || !state.endsAt) return;
    const tick=()=>{ const seconds=Math.max(0,Math.ceil((state.endsAt!-Date.now())/1000)); setRemaining(seconds); if(seconds===0){ const next={...stateRef.current,running:false,finished:true}; setState(next);stateRef.current=next;channel.current?.send({type:'broadcast',event:'game',payload:next}); playEnd(); } };
    tick(); timer.current=window.setInterval(tick,200);
    return ()=>window.clearInterval(timer.current);
  },[state.running,state.endsAt]);
  const playEnd=()=>{ try{ const Ctx=window.AudioContext; audio.current=audio.current||new Ctx(); const ctx=audio.current; [0,0.22,0.44].forEach((delay)=>{const osc=ctx.createOscillator();const gain=ctx.createGain();osc.frequency.value=delay===0?880:660;gain.gain.setValueAtTime(.0001,ctx.currentTime+delay);gain.gain.exponentialRampToValueAtTime(.22,ctx.currentTime+delay+.02);gain.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+delay+.18);osc.connect(gain);gain.connect(ctx.destination);osc.start(ctx.currentTime+delay);osc.stop(ctx.currentTime+delay+.2);}); }catch{} };
  const createRoom=()=>{const value=String(Math.floor(1000+Math.random()*9000));setTeam('blue');setState({...initial,card:randomCard(),turn:'blue'});connect(value);};
  const joinRoom=()=>{const value=code.trim().toUpperCase();if(value.length<4){alert('Introduza o código da sala.');return;}setTeam('yellow');connect(value);};
  const start=()=>{if(!room)return;publish({...stateRef.current,team,scores:stateRef.current.scores,card:randomCard(),endsAt:Date.now()+30000,running:true,finished:false,turn:team});};
  const guessed=()=>{const s=stateRef.current;publish({...s,scores:{...s.scores,[team]:s.scores[team]+1},card:randomCard()});};
  const skip=()=>publish({...stateRef.current,card:randomCard()});
  const reset=()=>publish({...initial,team,card:randomCard(),turn:team});
  return <main className="game-page">
    <header className="game-header"><a href="/" className="game-back"><ArrowLeft size={18}/> 30 Segundos</a><span className="game-brand">DESAFIO 30 SEGUNDOS</span></header>
    <section className="game-shell">
      <div className="game-intro"><span className="game-eyebrow">JOGO DE EQUIPAS</span><h1>30 segundos<span>.</span></h1><p>Uma palavra. Muitas pistas. Trinta segundos para a tua equipa adivinhar!</p></div>
      {!room ? <div className="game-lobby">
        <div className="lobby-card"><div className="lobby-icon blue"><Users/></div><h2>Criar uma sala</h2><p>Abre a sala neste telemóvel e partilha o código com o outro jogador.</p><button className="game-primary blue-btn" onClick={createRoom}>Criar sala azul</button></div>
        <div className="lobby-card"><div className="lobby-icon yellow"><Users/></div><h2>Entrar numa sala</h2><p>Introduz o código partilhado pelo primeiro telemóvel.</p><input className="room-input" value={code} onChange={e=>setCode(e.target.value)} placeholder="Código da sala" maxLength={4}/><button className="game-primary yellow-btn" onClick={joinRoom}>Entrar na sala</button></div>
        {!supabase && <p className="game-warning">A ligação em dois telemóveis requer as credenciais Supabase no ambiente de publicação.</p>}
      </div> : <>
        <div className="room-bar"><span><Wifi size={16}/> Sala <b>{room}</b></span><button onClick={()=>{navigator.clipboard?.writeText(room);setCopied(true);}}><Copy size={15}/>{copied?'Copiado':'Copiar código'}</button><span className="connection">{connected?'Ligado':'A ligar...'}</span></div>
        <div className="team-picker"><button className={team==='blue'?'selected blue-team':'blue-team'} onClick={()=>setTeam('blue')}> <i/> Equipa Azul</button><button className={team==='yellow'?'selected yellow-team':'yellow-team'} onClick={()=>setTeam('yellow')}><i/> Equipa Amarela</button></div>
        <div className="scoreboard"><div><small>EQUIPA AZUL</small><strong>{state.scores.blue}</strong></div><div className="score-divider">PONTOS</div><div><small>EQUIPA AMARELA</small><strong>{state.scores.yellow}</strong></div></div>
        <div className={'word-card '+(team==='blue'?'word-blue':'word-yellow')}><span>{state.finished?'TEMPO ESGOTADO':state.running?'ADIVINHA A PALAVRA':'CARTA DO JOGO'}</span><strong>{state.card}</strong>{state.finished&&<em>Fim da ronda!</em>}</div>
        <div className={'timer '+(remaining<=5?'urgent':'')}><strong>00:{String(remaining).padStart(2,'0')}</strong><small>SEGUNDOS</small></div>
        {state.running ? <div className="game-actions"><button className="game-primary success-btn" onClick={guessed}>✓ ACERTOU!</button><button className="game-secondary" onClick={skip}>Passar carta</button></div> : <div className="game-actions"><button className="game-primary start-btn" onClick={start} disabled={!connected}><Crown size={18}/> {state.finished?'Jogar outra ronda':'Começar 30 segundos'}</button><button className="game-secondary" onClick={reset}><RotateCcw size={16}/> Reiniciar pontos</button></div>}
        <p className="game-hint">Os dois telemóveis recebem as cartas, os pontos e o fim da contagem em tempo real. O som toca quando os 30 segundos terminam.</p>
      </>}
    </section>
  </main>;
}
