
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Send } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { MensagemSupabase } from "@/hooks/useMensagens";

interface FormularioMensagemProps {
  onSubmit: (mensagem: Omit<MensagemSupabase, 'id' | 'status' | 'created_at' | 'updated_at'>) => Promise<void>;
  onVoltar: () => void;
}

const FormularioMensagem = ({ onSubmit, onVoltar }: FormularioMensagemProps) => {
  const [formData, setFormData] = useState({
    nome: "",
    caracteristicas: "",
    curso: "",
    mensagem: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.nome || !formData.caracteristicas || !formData.curso || !formData.mensagem) {
      toast({
        title: "Erro",
        description: "Por favor, preencha todos os campos obrigatórios.",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit(formData);
      toast({
        title: "Sucesso!",
        description: "Mensagem enviada com sucesso.",
      });
      setFormData({
        nome: "",
        caracteristicas: "",
        curso: "",
        mensagem: ""
      });
    } catch (error) {
      // Erro já tratado no hook
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-rose-100 p-4">
      <div className="max-w-2xl mx-auto">
        <div className="mb-6">
          <Button 
            variant="ghost" 
            onClick={onVoltar}
            className="mb-4 hover:bg-pink-100"
            disabled={isSubmitting}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>
        </div>

        <Card className="shadow-xl">
          <CardHeader className="bg-pink-600 text-white rounded-t-lg">
            <CardTitle className="text-2xl flex justify-center items-center text-center">
              <Send className="w-6 h-6 mr-2 " />
              Formulário de Mensagem
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="nome" className="text-sm font-medium">
                  Nome *
                </Label>
                <Input
                  id="nome"
                  type="text"
                  value={formData.nome}
                  onChange={(e) => handleInputChange("nome", e.target.value)}
                  placeholder="Digite o nome de quem irá receber ♥"
                  className="border-2 focus:border-pink-500"
                  disabled={isSubmitting}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="caracteristicas" className="text-sm font-medium">
                  Características *
                </Label>
                <Input
                  id="caracteristicas"
                  type="text"
                  value={formData.caracteristicas}
                  onChange={(e) => handleInputChange("caracteristicas", e.target.value)}
                  placeholder="Descreva as principais características"
                  className="border-2 focus:border-pink-500"
                  disabled={isSubmitting}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="curso" className="text-sm font-medium">
                  Curso / Setor *
                </Label>
                <Input
                  id="curso"
                  type="text"
                  value={formData.curso}
                  onChange={(e) => handleInputChange("curso", e.target.value)}
                  placeholder="Digite o nome do Curso ou Setor"
                  className="border-2 focus:border-pink-500"
                  disabled={isSubmitting}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="mensagem" className="text-sm font-medium">
                  Mensagem *
                </Label>
                <Textarea
                  id="mensagem"
                  value={formData.mensagem}
                  onChange={(e) => handleInputChange("mensagem", e.target.value)}
                  placeholder="Digite sua mensagem aqui..."
                  rows={4}
                  className="border-2 focus:border-pink-500"
                  disabled={isSubmitting}
                />
              </div>

              <Button 
                type="submit" 
                className="w-full bg-pink-600 hover:bg-pink-700 text-white py-3 text-lg"
                disabled={isSubmitting}
              >
                <Send className="w-5 h-5 mr-2" />
                {isSubmitting ? "Enviando..." : "Enviar Mensagem"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default FormularioMensagem;
