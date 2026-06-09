import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ProvedorProjeto } from './context/ContextoProjeto';
import { Layout } from './components/Layout/Layout';
import { Painel } from './components/Painel/Painel';
import { DetalheProjeto } from './components/DetalheProjeto/DetalheProjeto';

function App() {
  return (
    <BrowserRouter>
      <ProvedorProjeto>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Painel />} />
            <Route path="projetos/:id" element={<DetalheProjeto />} />
          </Route>
        </Routes>
      </ProvedorProjeto>
    </BrowserRouter>
  );
}

export default App;
