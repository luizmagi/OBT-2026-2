/**
 * ProjetoView — página principal com grade de projetos, busca e filtros.
 * Mantém toda a lógica original de estado + busca + paginação,
 * com UI visual completamente renovada.
 */
import { useState, useMemo } from 'react';
import './ProjetoView.css';
import ProjetoCard from './ProjetoCard';
import ProjetoDetails from '../projetodetails/ProjetoDetails';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

// ─── Dataset de projetos ──────────────────────────────────────────────────────
const PROJETOS_DATA = [
  { titulo: 'Artemis III',               bandeira: 'eua.png',    fotoProjeto: 'artemis.jpg', status: true,  descricao: 'Missão tripulada da NASA para pousar humanos na superfície lunar pela primeira vez desde 1972, com foco no Polo Sul da Lua.' },
  { titulo: 'James Webb Space Telescope', bandeira: 'eua.png',    fotoProjeto: null,           status: true,  descricao: 'Telescópio espacial infravermelho da NASA projetado para observar as primeiras galáxias formadas após o Big Bang.' },
  { titulo: 'Mars Sample Return',         bandeira: 'eua.png',    fotoProjeto: null,           status: true,  descricao: 'Missão conjunta NASA/ESA para coletar e trazer amostras do solo marciano coletadas pelo rover Perseverance.' },
  { titulo: 'Europa Clipper',             bandeira: 'eua.png',    fotoProjeto: null,           status: true,  descricao: 'Sonda da NASA destinada a investigar a lua Europa de Júpiter em busca de condições habitáveis em seu oceano subsuperficial.' },
  { titulo: 'Starship HLS',              bandeira: 'eua.png',    fotoProjeto: null,           status: false, descricao: 'Veículo lunar da SpaceX selecionado pela NASA para transportar astronautas da órbita lunar à superfície da Lua.' },
  { titulo: 'DRAGONFLY',                 bandeira: 'eua.png',    fotoProjeto: null,           status: false, descricao: 'Missão da NASA que enviará um drone rotorcraft para explorar a superfície de Titã, lua de Saturno.' },
  { titulo: 'ExoMars Rosalind Franklin', bandeira: 'russia.png', fotoProjeto: null,           status: false, descricao: 'Rover europeu-russo para buscar sinais de vida passada ou presente em Marte perfurando até 2 metros de profundidade.' },
  { titulo: 'Luna-27',                   bandeira: 'russia.png', fotoProjeto: null,           status: false, descricao: 'Missão russa para pousar no Polo Sul lunar e analisar o solo em busca de água e recursos voláteis.' },
  { titulo: 'Tianwen-2',                 bandeira: 'china.png',  fotoProjeto: null,           status: true,  descricao: 'Missão chinesa para coletar amostras do asteroide Kamoʻoalewa e depois explorar um cometa do cinturão principal.' },
  { titulo: "Chang'e 7",                 bandeira: 'china.png',  fotoProjeto: null,           status: true,  descricao: 'Missão chinesa para explorar o Polo Sul da Lua, incluindo um mini voador para investigar crateras permanentemente sombreadas.' },
  { titulo: 'Mangalyaan 2',              bandeira: 'india.png',  fotoProjeto: null,           status: false, descricao: 'Segunda missão orbital de Marte da ISRO, com instrumentos científicos aprimorados para estudar a atmosfera marciana.' },
  { titulo: 'Aditya-L1',                bandeira: 'india.png',  fotoProjeto: null,           status: true,  descricao: 'Primeira missão solar da Índia, posicionada no ponto de Lagrange L1 para observar continuamente o Sol.' },
  { titulo: 'JUICE',                    bandeira: 'europa.png', fotoProjeto: null,           status: true,  descricao: 'Missão da ESA para estudar as luas geladas de Júpiter — Ganimedes, Calisto e Europa — em busca de oceanos subsuperficiais.' },
  { titulo: 'Hera',                     bandeira: 'europa.png', fotoProjeto: null,           status: true,  descricao: 'Missão da ESA para investigar o asteroide Dimorphos após o impacto da missão DART da NASA.' },
  { titulo: 'MMX',                      bandeira: 'japao.png',  fotoProjeto: null,           status: true,  descricao: 'Missão japonesa para explorar as luas de Marte, Fobos e Deimos, e retornar amostras de Fobos à Terra.' },
  { titulo: 'XRISM',                    bandeira: 'japao.png',  fotoProjeto: null,           status: true,  descricao: 'Telescópio de raios-X japonês para estudar plasma de alta temperatura em galáxias, aglomerados e remanescentes de supernovas.' },
  { titulo: 'FARQUHAR',                 bandeira: 'brasil.png', fotoProjeto: null,           status: false, descricao: 'Missão brasileira em desenvolvimento para observação da Terra com foco em monitoramento ambiental e mudanças climáticas.' },
  { titulo: 'Missão Centena',           bandeira: 'brasil.png', fotoProjeto: null,           status: true,  descricao: 'Projeto da AEB para formação de recursos humanos e desenvolvimento de microssatélites nacionais até 2030.' },
];

const POR_PAGINA = 12;

// ─── Componente ──────────────────────────────────────────────────────────────
const ProjetoView = () => {
  const [selecionado, setSelecionado] = useState(null);
  const [busca,       setBusca]       = useState('');
  const [filtro,      setFiltro]      = useState('todos'); // 'todos' | 'intacto' | 'avariado'
  const [pagina,      setPagina]      = useState(1);

  // Filtragem reactiva
  const projetosFiltrados = useMemo(() => {
    const q = busca.toLowerCase().trim();
    return PROJETOS_DATA.filter((p) => {
      const matchBusca  = !q || p.titulo.toLowerCase().includes(q);
      const matchFiltro =
        filtro === 'todos'    ||
        (filtro === 'intacto'  && p.status  === true)  ||
        (filtro === 'avariado' && p.status  === false);
      return matchBusca && matchFiltro;
    });
  }, [busca, filtro]);

  // Paginação
  const totalPaginas = Math.ceil(projetosFiltrados.length / POR_PAGINA);
  const inicio       = (pagina - 1) * POR_PAGINA;
  const paginados    = projetosFiltrados.slice(inicio, inicio + POR_PAGINA);

  // Stats
  const totalIntactos  = PROJETOS_DATA.filter((p) => p.status).length;
  const totalAvariados = PROJETOS_DATA.filter((p) => !p.status).length;

  // Handlers
  const handleBusca = (val) => { setBusca(val); setPagina(1); };
  const handleFiltro = (val) => { setFiltro(val); setPagina(1); };
  const handleCard   = (projeto) => setSelecionado(projeto);
  const handleVoltar = () => { setSelecionado(null); setBusca(''); };

  // ── Página de detalhes ──
  if (selecionado) {
    return <ProjetoDetails {...selecionado} onVoltar={handleVoltar} />;
  }

  return (
    <div className="projeto-view">
      {/* Cabeçalho com busca */}
      <Header onBusca={handleBusca} />

      {/* Filtros */}
      <div className="projeto-view__filters">
        {[
          { key: 'todos',    label: 'Todos',    count: PROJETOS_DATA.length },
          { key: 'intacto',  label: 'Intactos', count: totalIntactos },
          { key: 'avariado', label: 'Avariados', count: totalAvariados },
        ].map(({ key, label, count }) => (
          <button
            key={key}
            className={[
              'projeto-view__filter-chip',
              `projeto-view__filter-chip--${key}`,
              filtro === key ? 'projeto-view__filter-chip--active' : '',
            ].join(' ')}
            onClick={() => handleFiltro(key)}
          >
            {key !== 'todos' && <span className="projeto-view__filter-dot" />}
            {label} ({count})
          </button>
        ))}
      </div>

      {/* Stats */}
      <div className="projeto-view__stats">
        <div className="projeto-view__stat projeto-view__stat--total">
          <span className="projeto-view__stat-num">{PROJETOS_DATA.length}</span>
          projetos
        </div>
        <div className="projeto-view__stat projeto-view__stat--intact">
          <span className="projeto-view__stat-num">{totalIntactos}</span>
          intactos
        </div>
        <div className="projeto-view__stat projeto-view__stat--damaged">
          <span className="projeto-view__stat-num">{totalAvariados}</span>
          avariados
        </div>
      </div>

      {/* Grade de cards */}
      <div className="projeto-view__grid-wrapper">
        {paginados.length === 0 ? (
          <div className="projeto-view__empty">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
              <line x1="8" y1="11" x2="14" y2="11" />
            </svg>
            Nenhum projeto encontrado
          </div>
        ) : (
          <div className="projeto-view__grid">
            {paginados.map((projeto, i) => (
              <ProjetoCard
                key={`${projeto.titulo}-${i}`}
                projeto={projeto}
                onClick={handleCard}
                delay={i * 40}
              />
            ))}
          </div>
        )}
      </div>

      {/* Paginação */}
      <Footer total={totalPaginas} value={pagina} onChange={setPagina} />
    </div>
  );
};

export default ProjetoView;
