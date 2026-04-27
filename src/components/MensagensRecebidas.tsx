
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, MessageSquare, Clock, Loader2 } from "lucide-react";
import { MensagemSupabase } from "@/hooks/useMensagens";

interface MensagensRecebidasProps {
  mensagens: MensagemSupabase[];
  onSelecionarMensagem: (mensagem: MensagemSupabase) => void;
  onVoltar: () => void;
  loading?: boolean;
}

const MensagensRecebidas = ({ mensagens, onSelecionarMensagem, onVoltar, loading = false }: MensagensRecebidasProps) => {
  const mensagensNovas = mensagens.filter(m => m.status === 'Novo');
  const mensagensRecebidas = mensagens.filter(m => m.status === 'Entregue');

  const formatarData = (timestamp: string) => {
    return new Date(timestamp).toLocaleString('pt-BR');
  };

  const renderMensagem = (mensagem: MensagemSupabase) => (
    <Card 
      key={mensagem.id}
      className={`transition-all duration-300 hover:shadow-lg cursor-pointer ${
        mensagem.status === 'Novo' 
          ? 'border-l-4 border-l-red-500 hover:border-l-red-600' 
          : 'border-l-4 border-l-green-500 hover:border-l-green-600'
      }`}
      onClick={() => onSelecionarMensagem(mensagem)}
    >
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-semibold text-lg">{mensagem.nome}</h3>
          <Badge 
            variant="secondary" 
            className={`${
              mensagem.status === 'Novo' 
                ? 'bg-red-100 text-red-700' 
                : 'bg-green-100 text-green-700'
            }`}
          >
            {mensagem.status === 'Novo' ? 'Novo' : 'Entregue'}
          </Badge>
        </div>
        <p className="text-gray-600 mb-2">{mensagem.curso}</p>
        <div className="flex items-center text-sm text-gray-500 mb-3">
          <Clock className="w-4 h-4 mr-1" />
          {formatarData(mensagem.created_at)}
        </div>
        <Button 
          size="sm"
          className={`${
            mensagem.status === 'Novo' 
              ? 'bg-red-600 hover:bg-red-700' 
              : 'bg-green-600 hover:bg-green-700'
          }`}
          onClick={(e) => {
            e.stopPropagation();
            onSelecionarMensagem(mensagem);
          }}
        >
          Selecionar
        </Button>
      </CardContent>
    </Card>
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 flex items-center justify-center">
        <Card className="p-8 text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" />
          <p>Carregando mensagens...</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <Button 
            variant="ghost" 
            onClick={onVoltar}
            className="mb-4 hover:bg-blue-100"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>
        </div>

        <Card className="shadow-xl mb-6">
          <CardHeader className="bg-blue-600 text-white rounded-t-lg">
            <CardTitle className="text-2xl flex items-center">
              <MessageSquare className="w-6 h-6 mr-2" />
              Mensagens Recebidas
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="text-center p-4 bg-red-50 rounded-lg">
                <div className="text-2xl font-bold text-red-600">
                  {mensagensNovas.length}
                </div>
                <div className="text-sm text-gray-600">Mensagens Novas</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">
                  {mensagensRecebidas.length}
                </div>
                <div className="text-sm text-gray-600">Mensagens Entregues</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {mensagens.length === 0 ? (
          <Card className="text-center p-8">
            <MessageSquare className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              Nenhuma mensagem encontrada
            </h3>
            <p className="text-gray-500">
              As mensagens enviadas aparecerão aqui
            </p>
          </Card>
        ) : (
          <div className="space-y-4">
            {mensagensNovas.length > 0 && (
              <div>
                <h2 className="text-xl font-semibold mb-4 text-red-700">
                  Mensagens Novas ({mensagensNovas.length})
                </h2>
                <div className="space-y-3">
                  {mensagensNovas.map(renderMensagem)}
                </div>
              </div>
            )}

            {mensagensRecebidas.length > 0 && (
              <div className="mt-8">
                <h2 className="text-xl font-semibold mb-4 text-green-700">
                  Mensagens Entregues ({mensagensRecebidas.length})
                </h2>
                <div className="space-y-3">
                  {mensagensRecebidas.map(renderMensagem)}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default MensagensRecebidas;
