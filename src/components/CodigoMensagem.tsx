
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Hash, Copy, Check } from "lucide-react";
import { MensagemSupabase } from "@/hooks/useMensagens";

interface CodigoMensagemProps {
  mensagem: MensagemSupabase;
  onVoltar: () => void;
  onCodigoGerado: (codigo: string) => Promise<string>;
}

const CodigoMensagem = ({ mensagem, onVoltar, onCodigoGerado }: CodigoMensagemProps) => {
  const [codigo, setCodigo] = useState('');
  const [copiado, setCopiado] = useState(false);
  const [carregando, setCarregando] = useState(false);

  useEffect(() => {
    const gerarCodigo = async () => {
      if (mensagem.codigo) {
        setCodigo(mensagem.codigo);
        return;
      }

      setCarregando(true);
      try {
        const novoCode = await onCodigoGerado(mensagem.id);
        setCodigo(novoCode);
      } catch (error) {
        console.error('Erro ao gerar código:', error);
      } finally {
        setCarregando(false);
      }
    };

    gerarCodigo();
  }, [mensagem, onCodigoGerado]);

  const copiarCodigo = async () => {
    try {
      await navigator.clipboard.writeText(codigo);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch (error) {
      console.error('Erro ao copiar código:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-4">
      <div className="max-w-2xl mx-auto">
        <div className="mb-6">
          <Button 
            variant="ghost" 
            onClick={onVoltar}
            className="mb-4 hover:bg-green-100"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>
        </div>

        <Card className="shadow-xl">
          <CardHeader className="bg-green-600 text-white rounded-t-lg">
            <CardTitle className="text-2xl flex items-center justify-center">
              <Hash className="w-6 h-6 mr-2" />
              Código da Mensagem
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8 text-center space-y-6">
            {carregando ? (
              <div className="bg-white p-8 rounded-lg border-2 border-gray-200 shadow-inner">
                <p className="text-gray-600">Gerando código...</p>
              </div>
            ) : (
              <div className="bg-white p-8 rounded-lg border-2 border-gray-200 shadow-inner">
                <p className="text-sm text-gray-600 mb-4">Código gerado para esta mensagem:</p>
                <div className="text-5xl font-bold font-mono text-green-600 tracking-wider">
                  {codigo}
                </div>
              </div>
            )}
            
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm text-gray-700 mb-2">
                <strong>Instruções:</strong>
              </p>
              <p className="text-sm text-gray-600">
                Compartilhe este código com a pessoa que deve receber a mensagem. 
                Ela poderá usar este código para acessar sua mensagem.
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-gray-600">Para: <strong>{mensagem.nome}</strong></p>
              <p className="text-sm text-gray-600">Curso: <strong>{mensagem.curso}</strong></p>
            </div>

            {codigo && (
              <Button
                onClick={copiarCodigo}
                className="w-full bg-green-600 hover:bg-green-700"
              >
                {copiado ? (
                  <>
                    <Check className="w-4 h-4 mr-2" />
                    Código Copiado!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 mr-2" />
                    Copiar Código
                  </>
                )}
              </Button>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CodigoMensagem;
