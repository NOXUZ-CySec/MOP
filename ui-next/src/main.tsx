import { PageHeader } from "./PageHeader";
import Recovery83 from './Recovery83';
import Updater71 from './Updater71';
import Backup1098 from './Backup1098';
import { previewLabel1098 } from './version1098';
import Schedule70 from './Schedule70';
import Checklist68 from './Checklist68';
import Reports104 from './Reports104';
import Occurrences102 from './Occurrences102';
import './preview68.css';
import React,{useState,useEffect} from 'react';import {createPortal} from 'react-dom';import{createRoot}from'react-dom/client';import{LayoutDashboard,ClipboardList,BookOpen,Repeat2,ShieldCheck,BarChart3,Settings2,ChevronDown,Search,Bell,Plus,ArrowUpRight,Clock3,CheckCircle2,AlertTriangle,Activity,LogOut,PanelLeftClose,PanelLeftOpen,LockKeyhole,Eye,EyeOff,Monitor,Radio,CalendarDays,FileText,Command,Shield,Menu,Users}from'lucide-react';import NotificationCenter40,{type MOPNotice as Notice,type NoticeTarget} from './NotificationCenter40';import './style.css';import './fidelity26.css';import './reference27.css';import RecordsPage,{sampleRecords,type OperationalRecord} from './RecordsPage';import NewRecordPage from './NewRecordPage';import {convertRecords} from './recordAdapter33';import './records33.css';import './login331.css';import './login34.css';import OperationalHandover36 from './OperationalHandover36';import UserManagement35 from './UserManagement35';import './management35.css';import './handover36.css';import {handoverFromRecords} from './handoverAdapter34';import HandoverPage from './HandoverPage';import SchedulePage from './SchedulePage';import './records28.css';import './window28.css';import './handover29.css';import './schedule30.css';import './schedule31.css';import './branding31.css';import './integration32.css';import './profile43.css';import './overview45.css';import './confirm46.css';import './premium47.css';import './sidebar-settings84.css';import StartupReceipt108 from './StartupReceipt108';import Audit52 from './Audit52';import './awareness49.css';import './schedule50.css';import './awareness51.css';import './audit52.css';import './operator53.css';import Home54 from './Home54';

import {House,ArrowLeftRight,FilePlus2,List,RotateCw,UserRound,ShieldAlert,Minus,Square,Copy as RestoreIcon,X as CloseIcon,ChevronRight} from 'lucide-react';
import './mop-theme1081.css';
import './mop-theme1092.css';
import './mop-theme1094.css';
import './mop-theme1095.css';
import { Button } from "@/components/ui/button";
import { MopLoginFields } from "@/components/MopLoginFields";
import { MopCloseDialog } from "@/components/MopCloseDialog";
import './shadcn-mop.css';
import { ReadCoordinator1098, createReadSession1098 } from './queries1098/readCoordinator1098';


const nav = [
 ['Início',House],['Passagem de Turno',ArrowLeftRight],
 ['Registros',FileText],['Escala',CalendarDays],
 ['Checklists e Rotinas',ClipboardList],['Ocorrências',AlertTriangle],
 ['Relatórios',BarChart3],['Auditoria',ShieldCheck],['Gerenciar Usuários',Users]
] as const;
const managementTabs=new Set(['Relatórios','Auditoria','Gerenciar Usuários']);
type Account={demo?:boolean;authenticated:boolean;display_name?:string;username?:string;role?:string;mode?:string;firstConnection?:boolean;userId?:string;condos?:string[]|null};

const demoUsers:Record<string,{display_name:string;role:string}>={'admin.demo':{display_name:'Administrador de Testes',role:'admin'},'supervisor.demo':{display_name:'Supervisor de Testes',role:'supervisor'},'operador.demo':{display_name:'Operador de Testes',role:'operator'}};
const demoPassword='MOP-Teste-32!';
const roleCan=(role:string|undefined,action:string)=>{const rules:Record<string,string[]>={admin:['users','audit','reports','records','schedule','handover','checklists','settings'],supervisor:['audit','reports','records','schedule','handover','checklists','settings'],operator:['records','schedule','handover','checklists','settings'],viewer:['records','schedule','settings']};return (rules[role||'']||[]).includes(action)};const tabPermission=(name:string)=>({'Gerenciar Usuários':'users','Auditoria':'audit','Relatórios':'reports','Registros':'records','Passagem de Turno':'handover','Escala':'schedule','Checklists e Rotinas':'checklists','Ocorrências':'records','Configurações':'settings'} as Record<string,string>)[name];const cleanProfileName=(value:string)=>value.trim();const accountRole=(role?:string)=>({admin:'Administrador',supervisor:'Supervisor',operator:'Operador',viewer:'Visualizador'} as Record<string,string>)[role||'']||'Colaborador';
const events=[
 {title:'Checklist – Rotina de monitoramento',desc:'Concluído há 12 min',kind:'Concluído',color:'green',icon:CheckCircle2},
 {title:'Registro – Acesso não autorizado (Portaria B)',desc:'Registrado há 28 min',kind:'Registro',color:'blue',icon:FileText},
 {title:'Rotina – Backup de sistemas',desc:'Em execução há 41 min',kind:'Em andamento',color:'amber',icon:RotateCw},
 {title:'Passagem de Turno – Turno anterior',desc:'Recebida hoje, 06:00',kind:'Turno',color:'muted',icon:FileText},
] as const;
function MLogo(){return <img className="mop-brand-logo" src="./brand/mop-logo.webp" alt="MOP" draggable={false}/>}
function Spark({tone='blue'}:{tone?:string}){return <svg className={'spark '+tone} viewBox="0 0 70 32" aria-hidden="true"><path d="M0 23 C13 23 14 27 25 17 S38 6 44 9 S57 19 70 4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/><path d="M0 23 C13 23 14 27 25 17 S38 6 44 9 S57 19 70 4 L70 32 L0 32Z" fill="url(#sparkfade)" opacity=".20"/><defs><linearGradient id="sparkfade" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#20a3fa"/><stop offset="1" stopColor="#20a3fa" stopOpacity="0"/></linearGradient></defs></svg>}
function Kpi({icon:Icon,value,label,tone}:{icon:any,value:string,label:string,tone:string}){return <div className={'ref-kpi '+tone}><span className="ref-kpi-symbol"><Icon size={26}/></span><div className="ref-kpi-copy"><strong>{value}</strong><span>{label}</span></div><Spark tone={tone}/></div>}
function ShiftChart(){return <section className="ref-panel ref-progress"><div className="ref-panel-heading"><Clock3 size={26}/><h2>Resumo do Turno</h2></div><div className="ref-progress-inner"><div className="donut" role="img" aria-label="Progresso demonstrativo do turno: 82 por cento"><div className="donut-core"><strong>82%</strong><span>Progresso</span></div></div><div className="ref-legend">{[['green','Concluídas','24'],['blue','Em andamento','1'],['amber','Pendências','3'],['red','Ocorrências','1']].map(([color,label,value])=><div className="legend-row" key={label}><i className={color}/><span>{label}</span><b>{value}</b></div>)}</div></div></section>}
function MainOverview({records,demo,operator,role,onNavigate}:{records:OperationalRecord[],demo:boolean,operator:string,role:string,onNavigate:(tab:string)=>void}){
 const pending=records.filter(r=>r.status==='Pendente'),ongoing=records.filter(r=>r.status==='Em andamento'),done=records.filter(r=>r.status==='Concluído');
 const latest=[...records].sort((a,b)=>Date.parse(b.occurredAt)-Date.parse(a.occurredAt)).slice(0,5);
 const priority=[...pending,...ongoing].slice(0,5);
 const management=role==='admin'||role==='supervisor'||role==='administrador';
 return <div className="mop-operator53">
 <section className="mop-welcome53"><span className="mop-eyebrow53">CENTRAL DO OPERADOR</span><h2>Bem-vindo ao plantão, {operator||'Operador'}</h2><p>Consulte o que aconteceu e identifique o que precisa de atenção antes de iniciar suas atividades.</p><small>{demo?'Ambiente de demonstração — dados fictícios':'Resumo dos registros disponíveis; não representa confirmação de recebimento do turno.'}</small></section>
 <div className="mop-summary53"><div><strong>{pending.length}</strong><span>Pendências abertas</span></div><div><strong>{ongoing.length}</strong><span>Em andamento</span></div><div><strong>{latest.length}</strong><span>Registros recentes exibidos</span></div><div><strong>{done.length}</strong><span>Concluídos</span></div></div>
 <div className="mop-columns53"><section className="mop-panel53"><header><h3>Precisa de atenção</h3><button type="button" onClick={()=>onNavigate('Passagem de Turno')}>Passagem de turno →</button></header>{priority.length?priority.map(r=><button className="mop-entry53" type="button" key={r.id} onClick={()=>onNavigate('Registros')}><span className="mop-dot53"/><span><strong>{r.title}</strong><small>{r.condo} · {r.status}</small></span><ChevronDown size={16}/></button>):<p className="mop-empty53">Nenhuma pendência ou atividade em andamento nos registros disponíveis.</p>}</section>
 <section className="mop-panel53"><header><h3>O que aconteceu</h3><button type="button" onClick={()=>onNavigate('Registros')}>Ver registros →</button></header>{latest.length?latest.map(r=><button className="mop-entry53" type="button" key={r.id} onClick={()=>onNavigate('Registros')}><Clock3 size={17}/><span><strong>{r.title}</strong><small>{r.condo} · {new Date(r.occurredAt).toLocaleString('pt-BR',{timeZone:'America/Sao_Paulo'})}</small></span><span className="mop-status53">{r.status}</span></button>):<p className="mop-empty53">Nenhum registro disponível.</p>}</section></div>
 <section className="mop-actions53"><h3>Acesso rápido</h3><button type="button" onClick={()=>onNavigate('Passagem de Turno')}>Consultar passagem de turno</button><button type="button" onClick={()=>onNavigate('Registros')}>Consultar registros</button><button type="button" onClick={()=>onNavigate('Checklist e Rotinas')}>Checklist e rotinas</button></section>
 {management&&<details className="mop-management53"><summary>Indicadores de gestão <ChevronDown size={17}/></summary><div className="ref-kpis"><Kpi icon={FileText} value={String(records.length)} label="Registros" tone="blue"/><Kpi icon={CheckCircle2} value={String(done.length)} label="Concluídos" tone="green"/><Kpi icon={AlertTriangle} value={String(pending.length)} label="Pendências" tone="amber"/><Kpi icon={RotateCw} value={String(ongoing.length)} label="Em andamento" tone="red"/></div></details>}
 </div>
}
function App(){
 const closeTriggerRef=React.useRef<HTMLElement|null>(null);
 const [requestedRecord,setRequestedRecord]=useState<string|null>(null);
 const [requestedBriefing,setRequestedBriefing]=useState<{kind:'open'|'attention'|'previous';ids:string[]}|null>(null);const [requestedRoutine,setRequestedRoutine]=useState<string|null>(null);
 const[lastRecordsUpdate,setLastRecordsUpdate]=useState<Date|null>(null);
 const[motionEnabled,setMotionEnabled]=useState(()=>{try{return localStorage.getItem('mop-premium-motion')!=='off'}catch{return true}});const toggleMotion=()=>setMotionEnabled(current=>{try{localStorage.setItem('mop-premium-motion',current?'off':'on')}catch{}return !current});const[recoveryOpen,setRecoveryOpen]=useState(false);const[closePrompt,setClosePrompt]=useState(false);const[maximized,setMaximized]=useState(false);const windowControl=(action:'minimize'|'maximize'|'close')=>{const bridge=window.mopWindow;if(!bridge){setAuthError('Controles da janela indisponíveis nesta execução.');return}if(action==='close'){closeTriggerRef.current=document.activeElement instanceof HTMLElement?document.activeElement:null;setClosePrompt(true);return}void bridge.command(action).then(v=>{if(action==='maximize')setMaximized(!!v?.maximized)}).catch(e=>setAuthError('Falha ao controlar janela: '+(e instanceof Error?e.message:'erro inesperado')))};const closeDialog=<MopCloseDialog open={closePrompt} onOpenChange={setClosePrompt} onReturnFocus={()=>closeTriggerRef.current?.focus()} onConfirm={()=>{setClosePrompt(false);void window.mopWindow?.command('close').catch(e=>setAuthError(e instanceof Error?e.message:'Falha ao fechar.'))}}/>;const handoverDeferredRef=React.useRef<number|null>(null);const profileRoot=React.useRef<HTMLDivElement|null>(null);const[awarenessApproved,setAwarenessApproved]=useState(false);const[handoverRefresh,setHandoverRefresh]=useState(0),[pendingHandover,setPendingHandover]=useState<{deliveryId:number;outgoing:string;deliverySummary:string}|null>(null),[handoverStartupChecked,setHandoverStartupChecked]=useState(false),[auth,setAuth]=useState(false),[account,setAccount]=useState<Account|null>(null),[booting,setBooting]=useState(true),[busy,setBusy]=useState(false),[authError,setAuthError]=useState(''),[login,setLogin]=useState(''),[password,setPassword]=useState(''),[notices,setNotices]=useState<Notice[]>([]),[noticeError,setNoticeError]=useState(''),[userMenu,setUserMenu]=useState(false),[demoRecords,setDemoRecords]=useState<OperationalRecord[]>(sampleRecords),[liveRecords,setLiveRecords]=useState<OperationalRecord[]>([]),[recordsBusy,setRecordsBusy]=useState(false),[recordsError,setRecordsError]=useState(''),[editingRecord,setEditingRecord]=useState<OperationalRecord|null>(null),[duplicateSource,setDuplicateSource]=useState<string|null>(null),[tab,setTab]=useState<string>('Início'),[reveal,setReveal]=useState(false),[clock,setClock]=useState('');
 const noticeRequest=React.useRef(0);
 const recordsReader1098=React.useRef(new ReadCoordinator1098<OperationalRecord[]>()).current;
 const readSession1098=React.useMemo(()=>auth&&account?.authenticated&&!account?.demo?createReadSession1098(account):null,[auth,account]);
 const readSessionRef1098=React.useRef(readSession1098);
 const accountRef1098=React.useRef(account);
 accountRef1098.current=account;
 readSessionRef1098.current=readSession1098;
 const invalidateReads1098=React.useCallback(()=>{
   if(readSessionRef1098.current)readSessionRef1098.current.active=false;
   recordsReader1098.setScope(null);
   ++noticeRequest.current;setNotices([]);setNoticeError('');
   setLiveRecords([]);setRecordsBusy(false);setRecordsError('');setLastRecordsUpdate(null);
 },[recordsReader1098]);
 React.useLayoutEffect(()=>{
   if(readSession1098)readSession1098.active=true;
   recordsReader1098.setScope(readSession1098);
   setLiveRecords([]);setRecordsBusy(false);setRecordsError('');setLastRecordsUpdate(null);
   return()=>{if(readSession1098)readSession1098.active=false;recordsReader1098.clearScope(readSession1098)};
 },[readSession1098,recordsReader1098]);
 useEffect(()=>{let alive=true;const boot=async()=>{try{if(!window.mopDesktop){setAuthError('Abra pelo aplicativo MOP para autenticar.');return}const status=await window.mopDesktop.initialize();if(!alive)return;setAccount(status);setAwarenessApproved(false);setHandoverStartupChecked(false);setPendingHandover(null);handoverDeferredRef.current=null;setAuth(!!status.authenticated)}catch(e){if(alive)setAuthError(e instanceof Error?e.message:'Não foi possível iniciar o MOP.')}finally{if(alive)setBooting(false)}};boot();const off=window.mopDesktop?.onLocked(()=>{if(accountRef1098.current?.demo)return;invalidateReads1098();setAccount(null);setAuth(false);setAwarenessApproved(false);setUserMenu(false);setNotices([]);setNoticeError('');setPassword('')});return()=>{alive=false;off?.()}},[]);
 const refreshNotices=async()=>{
   const session=readSession1098;
   if(!window.mopDesktop||!session?.active||readSessionRef1098.current!==session)return;
   const request=++noticeRequest.current;
   try{
     const snapshot=await window.mopDesktop.notifications('snapshot');
     if(request!==noticeRequest.current||!session.active||readSessionRef1098.current!==session)return;
     setNotices(Array.isArray(snapshot?.history)?snapshot.history:Array.isArray(snapshot?.notifications)?snapshot.notifications:[]);setNoticeError(snapshot?.warning||'');
   }catch(e){if(request===noticeRequest.current&&session.active&&readSessionRef1098.current===session)setNoticeError(e instanceof Error?e.message:'Não foi possível carregar notificações.')}
 };
 useEffect(()=>{if(!auth||account?.demo)return;void refreshNotices();const id=setInterval(()=>void refreshNotices(),60000);const off=window.mopDesktop?.onAlert(()=>void refreshNotices());const offSync=window.mopDesktop?.onSync?.(status=>{if(status?.dataChanged)void refreshNotices()});return()=>{clearInterval(id);off?.();offSync?.()}},[readSession1098]);
 useEffect(()=>{if(!userMenu)return;const dismiss=(event:PointerEvent)=>{if(profileRoot.current&&!profileRoot.current.contains(event.target as Node))setUserMenu(false)};const escape=(event:KeyboardEvent)=>{if(event.key==='Escape')setUserMenu(false)};document.addEventListener('pointerdown',dismiss);document.addEventListener('keydown',escape);return()=>{document.removeEventListener('pointerdown',dismiss);document.removeEventListener('keydown',escape)}},[userMenu]);
 const authenticate=async(e:React.FormEvent)=>{e.preventDefault();if(busy||!window.mopDesktop)return;invalidateReads1098();setBusy(true);setAuthError('');try{const candidate=demoUsers[login.trim().toLowerCase()];if(candidate){if(password!==demoPassword)throw Error('Senha de demonstração incorreta.');setAccount({authenticated:true,demo:true,mode:'demo',username:login.trim().toLowerCase(),...candidate});setNotices([{key:'demo-welcome',title:'Ambiente de demonstração',detail:'Você está testando apenas a interface. Nenhum dado operacional será consultado ou alterado.',read:false}]);setPassword('');setAwarenessApproved(false);setAuth(true);return;}const result=await window.mopDesktop.auth('login',{login:login.trim(),password});setPassword('');if(!result.authenticated)throw Error('Credenciais não autorizadas.');setAccount(result);setAwarenessApproved(false);setHandoverStartupChecked(false);setPendingHandover(null);handoverDeferredRef.current=null;setAuth(true)}catch(e){setPassword('');setAuthError(e instanceof Error?e.message:'Falha ao autenticar.')}finally{setBusy(false)}};
 const readRecords1098=React.useCallback(async(invalidate=false)=>{
   const session=readSession1098;
   if(!session?.active||readSessionRef1098.current!==session)return;
   const bridge=window.mopDesktop;
   if(!bridge?.read48){setRecordsError('Leitura assíncrona indisponível nesta versão.');return}
   setRecordsBusy(true);setRecordsError('');
   const result=await recordsReader1098.request(session,async()=>convertRecords((await bridge.read48())?.items||[]),{invalidate});
   if(!session.active||readSessionRef1098.current!==session||!recordsReader1098.isCurrent(result))return;
   if(result.status==='ok'){
     setLiveRecords(result.value);setLastRecordsUpdate(new Date());setRecordsBusy(false);return result.value;
   }
   if(result.status==='error'){
     setRecordsError(result.error instanceof Error?result.error.message:'Não foi possível carregar os registros.');
     setRecordsBusy(false);
   }
 },[readSession1098,recordsReader1098]);
 const loadRecords=React.useCallback(()=>readRecords1098(true),[readRecords1098]);
 useEffect(()=>{if(readSession1098&&['Registros','Ocorrências','Relatórios','Passagem de Turno','Início'].includes(tab))void readRecords1098()},[readSession1098,tab,readRecords1098]);
 useEffect(()=>{
   if(!readSession1098)return;
   const off=window.mopDesktop?.onSync?.(state=>{if(state?.dataChanged&&['Registros','Ocorrências','Relatórios','Início','Passagem de Turno'].includes(tab))void readRecords1098(true)});
   return()=>off?.();
 },[readSession1098,tab,readRecords1098]);
 useEffect(()=>{
   if(!readSession1098||tab!=='Início'||!awarenessApproved)return;
   const id=setInterval(()=>void readRecords1098(),60000);return()=>clearInterval(id);
 },[readSession1098,tab,awarenessApproved,readRecords1098]);
 const editRecord=async(action:'edit'|'duplicate'|'delete',id:string,reason?:string)=>{if(!roleCan(account?.role,'records'))throw Error('Sem permissão para registros.');const current=(account?.demo?demoRecords:liveRecords).find(r=>r.id===id);if(!current)throw Error('Registro não encontrado. Atualize a lista.');if(action==='delete'){if(account?.role!=='admin')throw Error('Exclusão restrita ao administrador.');if(account.demo){setDemoRecords(v=>v.filter(r=>r.id!==id));return}if(!window.mopDesktop?.recordAction96)throw Error('Canal de registros indisponível.');await window.mopDesktop.recordAction96('delete',{id,reason});await loadRecords();return;}if(action==='edit'&&!account?.demo&&!['admin','supervisor'].includes(account?.role||'')&&current.authorId!==account?.userId)throw Error('Você só pode editar registros criados pela sua conta.');setDuplicateSource(action==='duplicate'?id:null);setEditingRecord(action==='duplicate'?{...current,id:'',title:current.title+' (cópia)',author:account?.display_name||account?.username||'Operador',authorId:account?.userId}:current);setTab('Novo Registro')};
 const saveDemoRecord=async(value:OperationalRecord)=>{
   if(!roleCan(account?.role,'records'))throw Error('Sem permissão para registros.');
   if(!account?.demo){
     const session=readSession1098;
     const currentSession=()=>!!session?.active&&readSessionRef1098.current===session;
     if(!currentSession())throw Error('Sessão indisponível. Entre novamente para continuar.');
     if(!window.mopDesktop?.createRecord43)throw Error('Canal de criação indisponível.');
     const input={condo:value.condo,subject:value.title,description:value.description,action_taken:value.details,category:value.category,status:value.status==='Concluído'?'Resolvido':value.status,reason:value.editReason};
     let result:{id:number;protocol:string}|undefined;
     try{
       result=editingRecord?.id?await window.mopDesktop.recordAction96!('edit',{...input,id:editingRecord.id}):duplicateSource?await window.mopDesktop.recordAction96!('duplicate',{...input,id:duplicateSource}):await window.mopDesktop.createRecord43(input);
     }catch(error){
       if(!currentSession())return;
       if(editingRecord?.id||duplicateSource)throw error;
       /* Acknowledge a committed create if its IPC response was lost. */
       const current=await window.mopDesktop?.read48?.();
       if(!currentSession())return;
       const matches=(current?.items||[]).filter((raw:any)=>raw&&raw.subject===input.subject&&raw.description===input.description&&raw.condo===input.condo&&raw.category===input.category&&Date.now()-Date.parse(raw.created_at||'')<120000);
       if(matches.length!==1)throw error;
       result={id:(matches[0] as any).id,protocol:(matches[0] as any).protocol||''};
     }
     if(!currentSession())return;
     setEditingRecord(null);setDuplicateSource(null);setTab('Registros');setRecordsError('');
     const rows=await readRecords1098(true);
     if(!currentSession())return;
     if(!rows)setRecordsError('Registro salvo. Atualize a lista para visualizá-lo.');
     else if(result&&!rows.some(row=>row.id===result.protocol||row.id===String(result.id)))setRecordsError('Registro confirmado, mas a lista ainda não foi atualizada. Use Atualizar.');
     return;
   }
   setDemoRecords(previous=>{const exists=previous.some(r=>r.id===value.id);return exists?previous.map(r=>r.id===value.id?value:r):[{...value,id:'R-D'+Date.now().toString(36),occurredAt:new Date().toISOString(),author:account.display_name||'Operador de Testes'},...previous]});
   setEditingRecord(null);setDuplicateSource(null);setRecordsError('');setTab('Registros');
 };
 useEffect(()=>{if(!auth||account?.demo||account?.role==='viewer'||!awarenessApproved)return;let alive=true;const timer=setInterval(()=>{void window.mopDesktop?.startup108?.('snapshot').then(s=>{if(alive&&!s?.accepted)setAwarenessApproved(false)}).catch(()=>{if(alive)setAwarenessApproved(false)})},60000);return()=>{alive=false;clearInterval(timer)}},[auth,account?.demo,account?.role,awarenessApproved]);
 const logout=async()=>{
   const session=readSession1098;
   invalidateReads1098();
   if(account?.demo){setAccount(null);setAwarenessApproved(false);setAuth(false);setUserMenu(false);setNotices([]);setPassword('');return}
   if(!window.mopDesktop){if(session){session.active=true;recordsReader1098.setScope(session)}return}
   try{
     await window.mopDesktop.auth('logout');
     if(readSessionRef1098.current!==session)return;
     setAccount(null);setAwarenessApproved(false);setAuth(false);setUserMenu(false);setNotices([]);setPassword('');
   }catch(e){
     if(session&&readSessionRef1098.current===session){session.active=true;recordsReader1098.setScope(session);void readRecords1098();setNoticeError(e instanceof Error?e.message:'Falha ao encerrar sessão.')}
   }
 };
 const markNotices=async(key?:string)=>{
   if(account?.demo){setNotices(current=>current.map(n=>(!key||n.key===key)?{...n,read:true}:n));return;}
   const session=readSession1098;
   const currentSession=()=>!!session?.active&&readSessionRef1098.current===session;
   if(!window.mopDesktop||!currentSession())throw Error('Avisos indisponíveis nesta sessão.');
   await window.mopDesktop.notifications(key?'read':'readAll',key?{key}:undefined);
   if(currentSession()){
     ++noticeRequest.current;
     setNotices(current=>current.map(n=>(!key||n.key===key)?{...n,read:true}:n));
     await refreshNotices();
   }
 };
 const noticeDestinations:Record<NoticeTarget,string>={records:'Registros',handover:'Passagem de Turno',checklists:'Checklists e Rotinas',schedule:'Escala'};
 const canOpenNotice=(target:NoticeTarget)=>roleCan(account?.role,tabPermission(noticeDestinations[target]));
 const openNotice=(target:NoticeTarget,notice:Notice)=>{
   if(!canOpenNotice(target))return;
   if(target==='records'){setRequestedBriefing(null);setRequestedRecord(notice.recordProtocol||null);}
   if(target==='checklists')setRequestedRoutine(null);
   setTab(noticeDestinations[target]);
 };
 useEffect(()=>{const update=()=>setClock(new Intl.DateTimeFormat('pt-BR',{hour:'2-digit',minute:'2-digit',timeZone:'America/Sao_Paulo'}).format(new Date()));update();const id=setInterval(update,60000);return()=>clearInterval(id)},[]);
 useEffect(()=>{const onClick=(e:MouseEvent)=>{const el=(e.target as HTMLElement).closest('[data-tab-target]');if(el){const requested=el.getAttribute('data-tab-target')||'Início';if(!tabPermission(requested)||roleCan(account?.role,tabPermission(requested)))setTab(requested)}};document.addEventListener('click',onClick);return()=>document.removeEventListener('click',onClick)},[account?.role]);
 useEffect(()=>{if(auth&&tabPermission(tab)&&!roleCan(account?.role,tabPermission(tab)))setTab('Início')},[auth,account?.role,tab]);
 useEffect(()=>{if(!auth||(!awarenessApproved&&account?.role!=='viewer'))return;const escapeHome=(event:KeyboardEvent)=>{if(event.key!=='Escape'||event.defaultPrevented||event.repeat||closePrompt||recoveryOpen)return;const modal=document.querySelector('[role="alertdialog"][aria-modal="true"],[role="dialog"][aria-modal="true"],.mop-confirm46-overlay,.check98-overlay,.mop108-backdrop');if(modal)return;if(tab!=='Início'){event.preventDefault();setTab('Início');setUserMenu(false)}};document.addEventListener('keydown',escapeHome);return()=>document.removeEventListener('keydown',escapeHome)},[auth,awarenessApproved,account?.role,tab,closePrompt,recoveryOpen]);
 if(booting)return <>{closeDialog}<div className="ref-login integration-loading" role="status"><div className="ref-login-drag82" aria-hidden="true" title="Arraste para mover a janela"/><div className="ref-login-window-actions"><button type="button" aria-label="Minimizar janela" onClick={()=>windowControl("minimize")}><Minus size={18}/></button><button type="button" className="ref-close" aria-label="Fechar janela" onClick={()=>windowControl("close")}><CloseIcon size={19}/></button></div><MLogo/><p>Preparando acesso seguro ao MOP...</p></div></>;
 if(booting)return <div className="ref-login integration-loading" role="status"><div className="ref-login-drag82" aria-hidden="true" title="Arraste para mover a janela"/><div className="ref-login-window-actions"><button type="button" aria-label="Minimizar janela" onClick={()=>windowControl("minimize")}><Minus size={18}/></button><button type="button" className="ref-close" aria-label="Fechar janela" onClick={()=>windowControl("close")}><CloseIcon size={19}/></button></div><MLogo/><p>Preparando acesso seguro ao MOP...</p></div>;
 if(!auth)return <>{closeDialog}<div className="ref-login"><div className="ref-login-drag82" aria-hidden="true" title="Arraste para mover a janela"/><div className="ref-login-window-actions"><button type="button" title="Minimizar janela" aria-label="Minimizar janela" onClick={()=>windowControl('minimize')}><Minus size={18}/></button><button type="button" title="Maximizar janela" aria-label="Maximizar janela" onClick={()=>windowControl('maximize')}><Square size={14}/></button><button type="button" className="ref-close" title="Fechar janela" aria-label="Fechar janela" onClick={()=>windowControl('close')}><CloseIcon size={19}/></button></div><div className="ref-wave top"/><div className="ref-wave bottom"/><div className="ref-login-inner"><div className="ref-login-brand login34-brand"><MLogo/><span className="ref-brand-caption">Central Operacional</span></div><form className="ref-login-card login331-entrance login34-entrance mop-shadcn-login" onSubmit={authenticate}><div className="ref-login-icon"><Shield size={26}/></div><span className="ref-eyebrow">ACESSO AUTENTICADO · {previewLabel1098.toUpperCase()}</span><h1>Bem-vindo ao MOP</h1><p>Central operacional com uma nova experiência visual.</p><MopLoginFields login={login} password={password} reveal={reveal} busy={busy} errorId={authError?"mop-login-error":undefined} onLoginChange={setLogin} onPasswordChange={setPassword} onRevealToggle={()=>setReveal(current=>!current)}/><Button type="submit" className="ref-login-button mop-login-submit" disabled={busy}>{busy?"Autenticando...":"Entrar no MOP"} <ArrowUpRight size={18}/></Button>{authError&&<p id="mop-login-error" className="integration-error" role="alert">{authError}</p>}<button className="ref-login-recovery83" type="button" onClick={()=>{setAuthError('');setRecoveryOpen(true)}}>Esqueceu sua senha?</button><div className="demo-credentials"><strong>Contas de homologação</strong><span>admin.demo · supervisor.demo · operador.demo</span><span>Senha: MOP-Teste-32!</span></div><span className="ref-login-notice"><ShieldCheck size={15}/> Contas .demo usam somente dados fictícios, sem acesso operacional.</span></form>{recoveryOpen&&<Recovery83 login={login} onClose={()=>setRecoveryOpen(false)} onSuccess={()=>{setRecoveryOpen(false);setAuthError('Senha redefinida. Entre com a nova senha.');setPassword('')}}/>}<p className="ref-login-footer">NOXUZ · MOP UI NEXT · {previewLabel1098.toUpperCase()}</p></div></div></>;
 if(account?.role!=='viewer'&&!awarenessApproved)return <>{closeDialog}<StartupReceipt108 key={(account?.userId||account?.username||'session')+'|'+!!account?.demo} identity={account?.display_name||account?.username||'Operador'} isDemo={!!account?.demo} onAccepted={()=>setAwarenessApproved(true)} onExit={()=>void logout()} secondaryDialogOpen={closePrompt} windowError={authError} windowActions={<div className="ref-window-actions"><button type="button" title="Minimizar janela" aria-label="Minimizar janela" onClick={()=>windowControl('minimize')}><Minus size={19}/></button><button type="button" title={maximized?'Restaurar janela':'Maximizar janela'} aria-label={maximized?'Restaurar janela':'Maximizar janela'} onClick={()=>windowControl('maximize')}>{maximized?<RestoreIcon size={15}/>:<Square size={15}/>}</button><button type="button" className="ref-close" title="Fechar janela" aria-label="Fechar janela" onClick={()=>windowControl('close')}><CloseIcon size={19}/></button></div>}/></>;
 return <>{closeDialog}<div className={"ref-app mop-premium47 "+(motionEnabled?"mop-motion-on":"mop-motion-off")}> <div className="ref-wave top"/><div className="ref-wave bottom"/>
 <aside className="ref-sidebar"><div className="ref-brand"><MLogo/><span className="ref-brand-caption">Central Operacional</span></div><nav aria-label="Navegação principal" className="ref-nav">
 <div className="mop108-nav-separator mop108-nav-operational" aria-label="Ferramentas operacionais"><span>OPERACIONAL</span></div>
 {nav.filter(([name])=>!managementTabs.has(name)&&(!tabPermission(name)||roleCan(account?.role,tabPermission(name)))).map(([name,Icon])=><button type="button" key={name} onClick={()=>{if(!tabPermission(name)||roleCan(account?.role,tabPermission(name)))setTab(name)}} className={'ref-nav-item '+(tab===name?'active':'')} aria-current={tab===name?'page':undefined}><Icon size={21}/><span>{name}</span></button>)}
 {(account?.role==='admin'||account?.role==='supervisor')&&<div className="mop108-nav-management" role="group" aria-label="Ferramentas de gestão"><div className="mop108-nav-separator"><span>GESTÃO</span></div>{nav.filter(([name])=>managementTabs.has(name)&&(!tabPermission(name)||roleCan(account?.role,tabPermission(name)))).map(([name,Icon])=><button type="button" key={name} onClick={()=>{if(!tabPermission(name)||roleCan(account?.role,tabPermission(name)))setTab(name)}} className={'ref-nav-item '+(tab===name?'active':'')} aria-current={tab===name?'page':undefined}><Icon size={21}/><span>{name}</span></button>)}</div>}
 </nav><div className="mop-sidebar-settings84"><button type="button" className={'ref-nav-item mop-sidebar-settings84-button '+(tab==='Configurações'?'active':'')} onClick={()=>setTab('Configurações')} aria-current={tab==='Configurações'?'page':undefined} title="Configurações e atualizações do MOP"><Settings2 size={21}/><span>Configurações</span></button></div><div ref={profileRoot} className="mop-profile52-root"><button type="button" className="ref-user" onClick={()=>setUserMenu(v=>!v)} title="Abrir informações da sessão" aria-expanded={userMenu}><span className="ref-avatar"><UserRound size={23}/></span><span><strong>{cleanProfileName(account?.display_name||account?.username||"Operador")}</strong><small><i/> {accountRole(account?.role)} {' | '} {account?.demo?"Demonstração":account?.mode==="offline"?"Offline":"Online"}</small></span><ChevronRight size={19}/></button>{userMenu&&<div className="mop-profile43" role="region" aria-label="Perfil e sessão do usuário">
  <div className="mop-profile43-header"><span className="mop-profile43-avatar"><UserRound size={23}/></span><div><strong>{cleanProfileName(account?.display_name||account?.username||"Colaborador")}</strong><small>@{account?.username||"usuario"}</small></div><span className="mop-profile43-status" title="Sessão ativa"/></div>
  <div className="mop-profile43-tag"><ShieldCheck size={14}/>{accountRole(account?.role)}<span>{account?.demo?"Demonstração":account?.mode==="offline"?"Offline":"Online"}</span></div>
  <div className="mop-profile43-section"><div><span>Turno de referência</span><strong>{Number(new Intl.DateTimeFormat('en-GB',{hour:'2-digit',hourCycle:'h23',timeZone:'America/Sao_Paulo'}).format(new Date()))>=6&&Number(new Intl.DateTimeFormat('en-GB',{hour:'2-digit',hourCycle:'h23',timeZone:'America/Sao_Paulo'}).format(new Date()))<18?'Diurno · 06h–18h':'Noturno · 18h–06h'}</strong></div><div><span>Escopo autorizado</span><strong>{account?.demo?'Dados fictícios':account?.condos?.length?account.condos.join(', '):'Definido pelo servidor'}</strong></div></div>
  <details className="mop-profile43-details"><summary>Detalhes da sessão <ChevronDown size={14}/></summary><code>{account?.userId||'Sessão de homologação'}</code></details>
  <button type="button" className="mop-profile43-logout" onClick={logout}><LogOut size={16}/> Encerrar sessão</button>
</div>}</div></aside>
 <div className="ref-page"><header className="ref-header mop-header53"><span className="ref-preview-indicator">{previewLabel1098}{previewLabel1098.startsWith('Preview.') ? ' HOMOLOGAÇÃO' : ''} · Central Operacional</span><button type="button" className="mop-motion47-toggle" onClick={toggleMotion} aria-pressed={motionEnabled} title={motionEnabled?"Desativar animações premium":"Ativar animações premium"}>{motionEnabled?"Efeitos: ligados":"Efeitos: desligados"}</button><NotificationCenter40 notices={notices} error={noticeError} onRead={markNotices} onRefresh={refreshNotices} canOpen={canOpenNotice} onOpen={openNotice}/><div className="ref-clock"><strong>{clock||'--:--'}</strong><span>{new Intl.DateTimeFormat('pt-BR',{weekday:'short',day:'2-digit',month:'short',timeZone:'America/Sao_Paulo'}).format(new Date())}</span></div><div className="ref-window-actions"><button type="button" title="Minimizar janela" aria-label="Minimizar janela" onClick={()=>windowControl('minimize')}><Minus size={19}/></button><button type="button" title={maximized?'Restaurar janela':'Maximizar janela'} aria-label={maximized?'Restaurar janela':'Maximizar janela'} onClick={()=>windowControl('maximize')}>{maximized?<RestoreIcon size={15}/>:<Square size={15}/>}</button><button type="button" className="ref-close" title="Fechar janela" aria-label="Fechar janela" onClick={()=>windowControl('close')}><CloseIcon size={19}/></button></div></header><main className="ref-main"><div className="mop-page47" key={tab}>{tab==='Auditoria'&&roleCan(account?.role,'audit')?<Audit52 demo={!!account?.demo}/>:tab==='Checklists e Rotinas'?<Checklist68 initialTaskId={requestedRoutine} onTaskHandled={()=>setRequestedRoutine(null)} role={account?.role||'operator'} demo={!!account?.demo}/>:tab==='Relatórios'?<Reports104 records={account?.demo?[]:liveRecords} role={account?.role||'operator'} demo={!!account?.demo} loading={recordsBusy} error={recordsError} onRefresh={loadRecords} onOpenRecord={id=>{setRequestedRecord(id);setTab('Registros')}}/>:tab==='Ocorrências'?<Occurrences102 records={account?.demo?demoRecords:liveRecords} role={account?.role||'operator'} demo={!!account?.demo} loading={recordsBusy} error={recordsError} onRefresh={loadRecords} onNewRecord={()=>{setEditingRecord(null);setDuplicateSource(null);setTab('Novo Registro')}} onOpenRecord={id=>{setRequestedRecord(id);setTab('Registros')}} onEditRecord={id=>{void editRecord('edit',id).catch(e=>setRecordsError(e instanceof Error?e.message:'Não foi possível abrir a edição da ocorrência'))}}/>:tab==='Escala'?<Schedule70 role={account?.role||'operator'} demo={!!account?.demo} employeeId={account?.userId||account?.username||''} employeeName={account?.display_name||account?.username||'Colaborador'}/>:tab==='Passagem de Turno'&&!account?.demo?<OperationalHandover36 sessionScope={readSession1098} onOpenRecord={id=>{void readRecords1098(true);setRequestedRecord(id);setTab('Registros')}} onNavigateRoutines={()=>setTab('Checklists e Rotinas')}/>:tab==='Passagem de Turno'?<><div className="integration-records-banner">{account?.demo?'Simulação de passagem de turno · dados fictícios, sem aceite operacional':'Visão operacional de registros e pendências · entrega e recebimento protegidos até homologação'}<button type="button" onClick={()=>{if(!account?.demo)loadRecords();setHandoverRefresh(v=>v+1)}}>Atualizar</button></div><HandoverPage key={(account?.demo?'demo':'live')+'-'+handoverRefresh+'-'+(account?.demo?demoRecords.length:liveRecords.length)} initial={handoverFromRecords(account?.demo?demoRecords:liveRecords,account?.display_name||account?.username||'Operador')} mode={account?.demo?'demo':'operational'} onOpenRecord={id=>{setRequestedRecord(id);setTab('Registros')}} onNavigateRoutines={()=>setTab('Checklists e Rotinas')}/></>:tab==='Registros'?<><div className="integration-records-banner">{account?.demo?'Ambiente de homologação · alterações fictícias':recordsBusy?'Carregando registros autorizados...':recordsError||'Consulta operacional · edição, duplicação e exclusão com auditoria'}{!account?.demo&&<button type="button" onClick={loadRecords}>Atualizar</button>}</div><RecordsPage initialScope={requestedBriefing?.kind} scopeIds={requestedBriefing?.ids} onScopeHandled={()=>setRequestedBriefing(null)} loading={!account?.demo&&recordsBusy} error={account?.demo?'':recordsError} onRetry={loadRecords} openRecordId={requestedRecord} onOpenRecordHandled={()=>setRequestedRecord(null)} mode={account?.demo?'demo':'operational'} role={account?.role||'operator'} userId={account?.userId||''} records={account?.demo?demoRecords:liveRecords} onCreate={()=>{if(roleCan(account?.role,'records')){setEditingRecord(null);setDuplicateSource(null);setTab('Novo Registro')}}} onAction={editRecord}/></>:tab==='Gerenciar Usuários'&&roleCan(account?.role,'users')?<UserManagement35 demo={!!account?.demo} onList={()=>window.mopDesktop!.management!('list')} onCreate={m=>window.mopDesktop!.management!('create',m)} onSave={m=>window.mopDesktop!.management!('save',{user_id:m.user_id||m.id,username:m.username,display_name:m.display_name,role:m.role,condos:m.condos})}/>:tab==='Novo Registro'&&roleCan(account?.role,'records')?<NewRecordPage key={tab} demo={!!account?.demo} initial={editingRecord} author={account?.display_name||'Operador'} onCancel={()=>{setEditingRecord(null);setDuplicateSource(null);setTab('Registros')}} onSave={saveDemoRecord}/>: <>{tab!=='Início'&&tab!=='Configurações'&&<div className="ref-title"><House size={33}/><div><h1>{tab}</h1><p>Protótipo visual · funcionalidade ainda não migrada</p></div></div>}{tab==='Início'?<Home54 onOpenScope={(kind,ids)=>{setRequestedBriefing({kind,ids});setRequestedRecord(null);setTab('Registros')}} onOpenRoutine={id=>{setRequestedRoutine(id);setTab('Checklists e Rotinas')}} onOpenRecord={(id)=>{setRequestedRecord(id);setTab('Registros')}} records={account?.demo?demoRecords:liveRecords} demo={!!account?.demo} operator={account?.display_name||account?.username||'Operador'} role={account?.role||'operator'} loading={recordsBusy} error={recordsError} onNavigate={setTab} onNewRecord={()=>{if(roleCan(account?.role,'records')){setEditingRecord(null);setDuplicateSource(null);setTab('Novo Registro')}}} onRefresh={loadRecords} accepted={awarenessApproved} lastUpdated={lastRecordsUpdate} sessionScope={readSession1098}/>:tab==='Configurações'?<section className="mop-settings84" aria-label="Configurações e atualizações"><PageHeader page="settings" title="Configurações" description="Atualização do aplicativo e histórico de versões."/><Updater71/>{!account?.demo&&account?.role==='admin'&&account?.condos==null&&<Backup1098 key={account?.userId||account?.username}/>}</section>:<section className="ref-placeholder"><Monitor size={32}/><h2>{tab}</h2><p>Esta tela será redesenhada com o mesmo padrão visual após a aprovação da Visão Geral. Nenhuma informação operacional está conectada.</p><button onClick={()=>setTab('Início')}>Voltar ao Início</button></section>}</>}<p className="ref-watermark">{previewLabel1098.toUpperCase()} · RELATÓRIOS OPERACIONAIS INTEGRADOS</p></div></main></div>
 </div></>
}
createRoot(document.getElementById('root')).render(<App/>);

