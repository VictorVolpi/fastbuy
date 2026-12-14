import { Routes, Route, useParams } from 'react-router-dom';
import Layout from './components/Layout';
import { Home } from './pages/Home';
import { Sobre } from './pages/Sobre';
import { Inventario } from './pages/Inventario';
import { Rede } from './pages/Rede';
import { Equipe } from './pages/Equipe';
import { Afiliado } from './pages/Afiliado';
import { PaginaErro } from './pages/PaginaErro';
import { Loja } from './pages/Loja';
import { Login } from './pages/Login';
import { Cadastro } from './pages/Cadastro';
import { TwoFactor } from './pages/TwoFactor';
import { AuthProvider } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import { CartDrawer } from './components/CartDrawer';

// Wrapper para permitir que a página de erro leia o código da URL (ex: /403 ou /404)
function PaginaErroWrapper({ codigoPadrao }: { codigoPadrao?: 403 | 404 }) {
  const params = useParams();
  const codigo = params.codigo ? (Number(params.codigo) as 403 | 404) : codigoPadrao;

  return <PaginaErro codigo={codigo} />;
}

export default function App() {
  return (
    <AuthProvider>
    <CartProvider>
    <Routes>
      {/* Marketplace e autenticação fictícia (tela cheia, com cabeçalho próprio) */}
      <Route path="/loja" element={<Loja />} />
      <Route path="/login" element={<Login />} />
      <Route path="/cadastro" element={<Cadastro />} />
      <Route path="/2fa" element={<TwoFactor />} />

      {/* Rotas de Erro em TELA CHEIA (Fora do Layout -> sem Header e Footer) */}
      <Route path="/403" element={<PaginaErro codigo={403} />} />
      <Route path="/404" element={<PaginaErro codigo={404} />} />
      <Route path="/erro/:codigo" element={<PaginaErroWrapper />} />

      {/* Rotas Normais da Aplicação (Dentro do Layout -> com Header e Footer) */}
      <Route
        path="/*"
        element={
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/sobre" element={<Sobre />} />
              <Route path="/inventario" element={<Inventario />} />
              <Route path="/rede" element={<Rede />} />
              <Route path="/equipe" element={<Equipe />} />
              <Route path="/afiliados" element={<Afiliado />} />

              {/* Qualquer outra URL não mapeada vai para a página 404 sem Layout */}
              <Route path="*" element={<PaginaErro codigo={404} />} />
            </Routes>
          </Layout>
        }
      />
    </Routes>
    <CartDrawer />
    </CartProvider>
    </AuthProvider>
  );
}