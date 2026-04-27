import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Search, MessageSquare, Heart } from "lucide-react";
import { MensagemSupabase } from "@/hooks/useMensagens";
import { toast } from "@/hooks/use-toast";

interface LeituraCodigoProps {
  onVoltar: () => void;
  onBuscarPorCodigo: (codigo: string) => Promise<MensagemSupabase | null>;
}

const LeituraCodigo = ({ onVoltar, onBuscarPorCodigo }: LeituraCodigoProps) => {
  const [codigoBusca, setCodigoBusca] = useState('');
  const [mensagemEncontrada, setMensagemEncontrada] = useState<MensagemSupabase | null>(null);
  const [buscando, setBuscando] = useState(false);
  const [buscaRealizada, setBuscaRealizada] = useState(false);

  const buscarMensagem = async () => {
    if (!codigoBusca.trim()) {
      toast({
        title: "Erro",
        description: "Por favor, digite um código para buscar.",
        variant: "destructive",
        duration: 2000,
      });
      return;
    }

    setBuscando(true);
    try {
      const mensagem = await onBuscarPorCodigo(codigoBusca.trim().toUpperCase());

      if (mensagem) {
        setMensagemEncontrada(mensagem);
        toast({
          title: "Sucesso!",
          description: "Mensagem encontrada!",
          duration: 2000,

        });
      } else {
        setMensagemEncontrada(null);
        toast({
          title: "Não encontrado",
          description: "Nenhuma mensagem encontrada com este código.",
          variant: "destructive",
          duration: 2000,

        });
      }
    } catch (error) {
      console.error('Erro ao buscar mensagem:', error);
      toast({
        title: "Erro",
        description: "Erro ao buscar mensagem. Tente novamente.",
        variant: "destructive"
      });
    } finally {
      setBuscando(false);
      setBuscaRealizada(true); // Marque que a busca já foi realizada
    }
  };

  const formatarData = (timestamp: string) => {
    return new Date(timestamp).toLocaleString('pt-BR');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-red-100 p-4">
      <div className="max-w-3xl mx-auto">
        <div className="mb-6">
          <Button
            variant="ghost"
            onClick={onVoltar}
            className="mb-4 hover:bg-pink-100"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>
        </div>

        <Card className="shadow-xl mb-6">
          <CardHeader className="bg-pink-600 text-white rounded-t-lg">
            <CardTitle className="text-2xl flex justify-center items-center space-x-2">
              <Search className="w-6 h-6 mr-2 " />
              Leitura de Mensagem
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-4">
              <div className="bg-pink-50 p-4 rounded-lg">
                <p className="text-sm text-gray-700 mb-2">
                  <strong>Digite o código da mensagem:</strong>
                </p>
                <p className="text-sm text-gray-600">
                  Insira o código de 8 caracteres que você recebeu para visualizar a mensagem.
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="codigoBusca" className="text-sm font-medium">
                  Código da Mensagem
                </Label>
                <div className="flex space-x-2">
                  <Input
                    id="codigoBusca"
                    type="text"
                    value={codigoBusca}
                    onChange={(e) => setCodigoBusca(e.target.value.toUpperCase())}
                    placeholder="Digite o código..."
                    className="border-2 focus:border-pink-500 font-mono text-lg"
                    maxLength={8}
                    disabled={buscando}
                  />
                  <Button
                    onClick={buscarMensagem}
                    className="bg-pink-600 hover:bg-pink-700"
                    disabled={buscando}
                  >
                    <Search className="w-4 h-4 mr-2" />
                    {buscando ? "Buscando..." : "Buscar"}
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Exibe a mensagem encontrada */}
        {mensagemEncontrada ? (
          <Card className="shadow-xl">
            <CardHeader className="bg-pink-600 text-white rounded-t-lg">
              <CardTitle className="text-xl flex justify-center items-center space-x-2">
                <Heart className="w-5 h-5 mr-2" />
                Sua Mensagem de Amor
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-sm text-gray-600">Para</p>
                  <p className="font-semibold">{mensagemEncontrada.nome}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Curso</p>
                  <p className="font-semibold">{mensagemEncontrada.curso}</p>
                </div>
              </div>

              <div className="mb-4">
                <p className="text-sm text-gray-600">Características</p>
                <p className="font-semibold text-pink-700">{mensagemEncontrada.caracteristicas}</p>
              </div>

              <div className="mb-4">
                <p className="text-sm text-gray-600">Data/Hora</p>
                <p className="font-semibold">{formatarData(mensagemEncontrada.created_at)}</p>
              </div>

              <div className="border-t pt-4">
                <p className="text-sm text-gray-600 mb-2">Mensagem Completa</p>
                <div className="bg-pink-50 p-6 rounded-lg border-2 border-pink-200">
                  <p className="text-gray-800 leading-relaxed whitespace-pre-wrap text-lg">
                    {mensagemEncontrada.mensagem}
                  </p>
                </div>
              </div>

              <div className="bg-pink-50 p-4 rounded-lg mt-4 text-center">
                <p className="text-sm text-pink-700">
                  💕 Esta mensagem foi criada especialmente para você! 💕
                </p>
              </div>
            </CardContent>
          </Card>
        ) : buscaRealizada && !mensagemEncontrada ? (
          <Card className="shadow-xl">
            <CardContent className="p-6 text-center">
              <MessageSquare className="w-16 h-16 mx-auto text-gray-400 mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                Mensagem não encontrada
              </h3>
              <p className="text-gray-500">
                Verifique se o código está correto. Lembre-se de que são 8 caracteres.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="text-center py-8 text-gray-500">
            <p></p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LeituraCodigo;