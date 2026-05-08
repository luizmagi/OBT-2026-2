/**
 * App — raiz da aplicação SOS Patinhas.
 * Remove a dependência do MantineProvider já que o design foi
 * reimplementado com CSS puro / variáveis CSS.
 */
import ProjetoView from './pages/projetoview/ProjetoView';

function App() {
  return <ProjetoView />;
}

export default App;
