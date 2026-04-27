
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Hash, User, GraduationCap, Clock, Check } from "lucide-react";
import { MensagemSupabase } from "@/hooks/useMensagens";

interface DetalhesMensagemProps {
  mensagem: MensagemSupabase;
  onGerarCodigo: () => void;
  onMarcarEntregue: () => void;
  onVoltar: () => void;
}

const DetalhesMensagem = ({ mensagem, onGerarCodigo, onMarcarEntregue, onVoltar }: DetalhesMensagemProps) => {
  const formatarData = (timestamp: string) => {
    return new Date(timestamp).toLocaleString('pt-BR');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 p-4">
      <div className="max-w-2xl mx-auto">
        <div className="mb-6">
          <Button
            variant="ghost"
            onClick={onVoltar}
            className="mb-4 hover:bg-purple-100"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar para Lista
          </Button>
        </div>

        <Card className="shadow-xl">
          <CardHeader className="bg-purple-600 text-white rounded-t-lg">
            <div className="flex justify-between items-center">
              <CardTitle className="text-xl">Detalhes da Mensagem</CardTitle>
              <Badge
                variant="secondary"
                className={`${mensagem.status === 'Novo'
                    ? 'bg-red-100 text-red-700'
                    : 'bg-green-100 text-green-700'
                  }`}
              >
                {mensagem.status === 'Novo' ? 'Novo' : 'Entregue'}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            <div className="flex items-center space-x-3">
              <User className="w-5 h-5 text-purple-600" />
              <div>
                <p className="text-sm text-gray-600">Nome</p>
                <p className="font-semibold">{mensagem.nome}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <GraduationCap className="w-5 h-5 text-purple-600" />
              <div>
                <p className="text-sm text-gray-600">Curso</p>
                <p className="font-semibold">{mensagem.curso}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Clock className="w-5 h-5 text-purple-600" />
              <div>
                <p className="text-sm text-gray-600">Data/Hora</p>
                <p className="font-semibold">{formatarData(mensagem.created_at)}</p>
              </div>
            </div>

            <div className="border-t pt-4">
              <p className="text-sm text-gray-600 mb-2">Características</p>
              <p className="bg-gray-50 p-3 rounded-lg font-medium">
                {mensagem.caracteristicas}
              </p>
            </div>

            <div className="border-t pt-4">
              <p className="text-sm text-gray-600 mb-2">Mensagem Completa</p>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-800 leading-relaxed whitespace-pre-wrap">
                  {mensagem.mensagem}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:space-x-3 space-y-3 sm:space-y-0">
              <Button
                onClick={onGerarCodigo}
                className="bg-purple-600 hover:bg-purple-700 text-white py-3 flex-1 w-full sm:w-auto"
              >
                <Hash className="w-5 h-5 mr-2" />
                Gerar Código da Mensagem
              </Button>

              {mensagem.status === 'Novo' && (
                <Button
                  onClick={onMarcarEntregue}
                  className="bg-green-600 hover:bg-green-700 text-white py-3 flex-1 w-full sm:w-auto"
                >
                  <Check className="w-5 h-5 mr-2" />
                  Marcar como Entregue
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DetalhesMensagem;
