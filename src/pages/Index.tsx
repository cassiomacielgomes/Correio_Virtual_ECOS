
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import FormularioMensagem from "@/components/FormularioMensagem";
import MensagensRecebidas from "@/components/MensagensRecebidas";
import DetalhesMensagem from "@/components/DetalhesMensagem";
import CodigoMensagem from "@/components/CodigoMensagem";
import LeituraCodigo from "@/components/LeituraCodigo";
import { MessageSquare, List, Heart, Search, Shield } from "lucide-react";
import { useMensagens, MensagemSupabase } from "@/hooks/useMensagens";
import { toast } from "@/hooks/use-toast";

const Index = () => {
  const [telaAtual, setTelaAtual] = useState<'home' | 'formulario' | 'mensagens' | 'detalhes' | 'codigo' | 'leitura' | 'login'>('home');
  const [perfilUsuario, setPerfilUsuario] = useState<'usuario' | 'admin' | null>(null);
  const [mensagemSelecionada, setMensagemSelecionada] = useState<MensagemSupabase | null>(null);
  const [loginData, setLoginData] = useState({ usuario: '', senha: '' });

  const {
    mensagens,
    loading,
    adicionarMensagem,
    atualizarStatusMensagem,
    buscarMensagemPorCodigo,
    gerarCodigoParaMensagem
  } = useMensagens();

  const handleAdicionarMensagem = async (novaMensagem: Omit<MensagemSupabase, 'id' | 'status' | 'created_at' | 'updated_at' | 'codigo'>) => {
    try {
      await adicionarMensagem(novaMensagem);
      setTelaAtual('home');
      setPerfilUsuario(null);
    } catch (error) {
      // Erro já tratado no hook
    }
  };

  const selecionarMensagem = (mensagem: MensagemSupabase) => {
    setMensagemSelecionada(mensagem);
    setTelaAtual('detalhes');
  };

  const gerarCodigoMensagem = async (mensagem: MensagemSupabase) => {
    setMensagemSelecionada(mensagem);
    setTelaAtual('codigo');
  };

  const handleGerarCodigo = async (mensagemId: string): Promise<string> => {
    return await gerarCodigoParaMensagem(mensagemId);
  };

  const voltarParaHome = () => {
    setTelaAtual('home');
    setPerfilUsuario(null);
    setMensagemSelecionada(null);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginData.usuario === 'Admin' && loginData.senha === 'Senac2025!@#$') {
      setPerfilUsuario('admin');
      setTelaAtual('mensagens');
      setLoginData({ usuario: '', senha: '' });
    } else {
      toast({
        title: "Erro",
        description: "Usuário ou senha incorretos.",
        variant: "destructive"
      });
    }
  };

  // Função para lidar com o clique no botão "Ler Mensagem"
  const handleLerMensagem = () => {
    console.log('Botão Ler Mensagem clicado - Estado atual:', telaAtual);
    setTelaAtual('leitura');
    console.log('Estado alterado para: leitura');
  };

  const renderTela = () => {
    console.log('renderTela - telaAtual:', telaAtual, 'perfilUsuario:', perfilUsuario);

    if (telaAtual === 'leitura') {
      console.log('Renderizando LeituraCodigo');
      return (
        <LeituraCodigo
          onVoltar={voltarParaHome}
          onBuscarPorCodigo={buscarMensagemPorCodigo}
        />
      );
    }

    // Tela de login admin
    if (telaAtual === 'login') {
      return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
          <div className="max-w-md w-full">
            <Card className="shadow-xl">
              <CardHeader className="bg-blue-600 text-white rounded-t-lg">
                <CardTitle className="text-2xl flex items-center justify-center">
                  <Shield className="w-6 h-6 mr-2" />
                  Login Administrativo
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="usuario">Usuário</Label>
                    <Input
                      id="usuario"
                      type="text"
                      value={loginData.usuario}
                      onChange={(e) => setLoginData(prev => ({ ...prev, usuario: e.target.value }))}
                      placeholder="Digite o usuário"
                      className="border-2 focus:border-blue-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="senha">Senha</Label>
                    <Input
                      id="senha"
                      type="password"
                      value={loginData.senha}
                      onChange={(e) => setLoginData(prev => ({ ...prev, senha: e.target.value }))}
                      placeholder="Digite a senha"
                      className="border-2 focus:border-blue-500"
                    />
                  </div>
                  <div className="flex space-x-2">
                    <Button
                      type="submit"
                      className="flex-1 bg-blue-600 hover:bg-blue-700"
                    >
                      Entrar
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={voltarParaHome}
                      className="flex-1"
                    >
                      Cancelar
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      );
    }

    // Tela principal de seleção
    if (!perfilUsuario) {
      return (
        <div className="min-h-screen bg-gradient-to-r from-purple-100 to-pink-200 flex items-center justify-center p-4">
          <div className="max-w-2xl w-full">
            <div className="flex items-center justify-center mb-6">
              <div className="mr-1"> {/* Espaço entre a imagem e o texto */}
                <img
                  src="/ecos/ARRAIA.png" // Caminho para a imagem
                  alt="Logo do Sistema"
                  width={300} // Largura da imagem
                  height={200} // Altura da imagem
                  className="rounded-full" // Estilo opcional (ex: bordas arredondadas)
                />
              </div>
              <div>
                <h1 className="text-4xl font-bold text-pink-900 mb-4 text-center">
                  Correio Elegante Virtual
                </h1>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <Card className="hover:shadow-lg transition-all duration-300 hover:scale-105">
                <CardHeader className="text-center">
                  <div className="mx-auto w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mb-4">
                    <Heart className="w-8 h-8 text-pink-600" />
                  </div>
                  <CardTitle className="text-xl">Escreva sua mensagem aqui!</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-gray-600 mb-4">
                    Aqui é o primeiro passo para você encontrar o amor da sua vida
                  </p>
                  <Button
                    onClick={() => {
                      setPerfilUsuario('usuario');
                      setTelaAtual('formulario');
                    }}
                    className="w-full bg-pink-600 hover:bg-pink-700"
                  >
                    Escrever Mensagem
                  </Button>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-all duration-300 hover:scale-105">
                <CardHeader className="text-center">
                  <div className="mx-auto w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                    <Search className="w-8 h-8 text-purple-600" />
                  </div>
                  <CardTitle className="text-xl">Curioso? Leia aqui a mensagem que te enviaram.</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-gray-600 mb-4">
                    Seu admirador secreto tem uma mensagem para você.
                  </p>
                  <Button
                    onClick={handleLerMensagem}
                    className="w-full bg-purple-600 hover:bg-purple-700"
                  >
                    Ler Mensagem
                  </Button>
                </CardContent>
              </Card>
            </div>

            <div className="text-center">
              <Card className="hover:shadow-lg transition-all duration-300 hover:scale-105">
                <CardHeader className="text-center">
                  <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                    <Shield className="w-8 h-8 text-blue-600" />
                  </div>
                  <CardTitle className="text-xl">Administrador</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-gray-600 mb-4">
                    Gerencie e visualize todas as mensagens
                  </p>
                  <Button
                    onClick={() => setTelaAtual('login')}
                    className="w-full bg-blue-600 hover:bg-blue-700"
                  >
                    Acessar como Admin
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      );
    }

    // Telas específicas por perfil
    switch (telaAtual) {
      case 'formulario':
        console.log('Renderizando FormularioMensagem');
        return (
          <FormularioMensagem
            onSubmit={handleAdicionarMensagem}
            onVoltar={voltarParaHome}
          />
        );
      case 'mensagens':
        console.log('Renderizando MensagensRecebidas');
        return (
          <MensagensRecebidas
            mensagens={mensagens}
            onSelecionarMensagem={selecionarMensagem}
            onVoltar={voltarParaHome}
            loading={loading}
          />
        );
      case 'detalhes':
        console.log('Renderizando DetalhesMensagem');
        return mensagemSelecionada ? (
          <DetalhesMensagem
            mensagem={mensagemSelecionada}
            onGerarCodigo={() => gerarCodigoMensagem(mensagemSelecionada)}
            onMarcarEntregue={() => atualizarStatusMensagem(mensagemSelecionada.id, 'Entregue')}
            onVoltar={() => setTelaAtual('mensagens')}
          />
        ) : null;
      case 'codigo':
        console.log('Renderizando CodigoMensagem');
        return mensagemSelecionada ? (
          <CodigoMensagem
            mensagem={mensagemSelecionada}
            onVoltar={() => setTelaAtual('detalhes')}
            onCodigoGerado={handleGerarCodigo}
          />
        ) : null;
      default:
        console.log('Caso default - retornando null');
        return null;
    }
  };

  return renderTela();
};

export default Index;
