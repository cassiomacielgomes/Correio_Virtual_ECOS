
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, QrCode, Search, MessageSquare } from "lucide-react";
import { MensagemSupabase } from "@/hooks/useMensagens";
import { toast } from "@/hooks/use-toast";

interface LeituraQRProps {
  mensagens: MensagemSupabase[];
  qrId: string;
  onVoltar: () => void;
}

const LeituraQR = ({ mensagens, qrId, onVoltar }: LeituraQRProps) => {
  const [idBusca, setIdBusca] = useState(qrId);
  const [mensagemEncontrada, setMensagemEncontrada] = useState<MensagemSupabase | null>(
    qrId ? mensagens.find(m => m.id === qrId) || null : null
  );

  const buscarMensagem = () => {
    if (!idBusca.trim()) {
      toast({
        title: "Erro",
        description: "Por favor, digite um ID para buscar.",
        variant: "destructive"
      });
      return;
    }

    const mensagem = mensagens.find(m => m.id === idBusca.trim());
    
    if (mensagem) {
      setMensagemEncontrada(mensagem);
      toast({
        title: "Sucesso!",
        description: "Mensagem encontrada!",
      });
    } else {
      setMensagemEncontrada(null);
      toast({
        title: "Não encontrado",
        description: "Nenhuma mensagem encontrada com este ID.",
        variant: "destructive"
      });
    }
  };

  const formatarData = (timestamp: string) => {
    return new Date(timestamp).toLocaleString('pt-BR');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-100 p-4">
      <div className="max-w-3xl mx-auto">
        <div className="mb-6">
          <Button 
            variant="ghost" 
            onClick={onVoltar}
            className="mb-4 hover:bg-orange-100"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>
        </div>

        {/* Só mostra a seção de busca se não encontrou mensagem */}
        {!mensagemEncontrada && (
          <Card className="shadow-xl mb-6">
            <CardHeader className="bg-orange-600 text-white rounded-t-lg">
              <CardTitle className="text-2xl flex items-center">
                <QrCode className="w-6 h-6 mr-2" />
                Leitura de QR Code
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="bg-orange-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-700 mb-2">
                    <strong>Simulação de QR Code:</strong>
                  </p>
                  <p className="text-sm text-gray-600">
                    Em um cenário real, esta tela seria aberta automaticamente ao escanear um QR Code. 
                    Para testar, digite o ID de uma mensagem existente.
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="idBusca" className="text-sm font-medium">
                    ID da Mensagem (QR Code)
                  </Label>
                  <div className="flex space-x-2">
                    <Input
                      id="idBusca"
                      type="text"
                      value={idBusca}
                      onChange={(e) => setIdBusca(e.target.value)}
                      placeholder="Digite o ID da mensagem..."
                      className="border-2 focus:border-orange-500"
                    />
                    <Button 
                      onClick={buscarMensagem}
                      className="bg-orange-600 hover:bg-orange-700"
                    >
                      <Search className="w-4 h-4 mr-2" />
                      Buscar
                    </Button>
                  </div>
                </div>

                {mensagens.length > 0 && (
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-700 mb-2">
                      <strong>IDs disponíveis para teste:</strong>
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {mensagens.map((mensagem) => (
                        <button
                          key={mensagem.id}
                          onClick={() => setIdBusca(mensagem.id)}
                          className="text-xs bg-white px-2 py-1 rounded border hover:bg-gray-50"
                        >
                          {mensagem.id}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {mensagemEncontrada ? (
          <Card className="shadow-xl">
            <CardHeader className="bg-green-600 text-white rounded-t-lg">
              <CardTitle className="text-xl flex items-center">
                <MessageSquare className="w-5 h-5 mr-2" />
                Mensagem Encontrada
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-sm text-gray-600">Nome</p>
                  <p className="font-semibold">{mensagemEncontrada.nome}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Curso</p>
                  <p className="font-semibold">{mensagemEncontrada.curso}</p>
                </div>
              </div>

              <div className="mb-4">
                <p className="text-sm text-gray-600">Data/Hora</p>
                <p className="font-semibold">{formatarData(mensagemEncontrada.created_at)}</p>
              </div>

              <div className="border-t pt-4">
                <p className="text-sm text-gray-600 mb-2">Mensagem Completa</p>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-gray-800 leading-relaxed whitespace-pre-wrap">
                    {mensagemEncontrada.mensagem}
                  </p>
                </div>
              </div>

              <div className="bg-green-50 p-4 rounded-lg mt-4">
                <p className="text-sm text-green-700">
                  ✅ Esta mensagem foi acessada via QR Code
                </p>
              </div>
            </CardContent>
          </Card>
        ) : idBusca && (
          <Card className="shadow-xl">
            <CardContent className="p-6 text-center">
              <QrCode className="w-16 h-16 mx-auto text-gray-400 mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                Mensagem não encontrada
              </h3>
              <p className="text-gray-500">
                Verifique se o ID está correto ou se a mensagem existe no sistema.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default LeituraQR;
