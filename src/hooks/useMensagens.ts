import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";

export interface MensagemSupabase {
  id: string;
  nome: string;
  caracteristicas: string;
  curso: string;
  mensagem: string;
  status: 'Novo' | 'Entregue';
  codigo?: string | null;
  created_at: string;
  updated_at: string;
}

export const useMensagens = () => {
  const [mensagens, setMensagens] = useState<MensagemSupabase[]>([]);
  const [loading, setLoading] = useState(true);

  // Função para gerar código único de 8 caracteres
  const gerarCodigoUnico = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let codigo = '';
    for (let i = 0; i < 8; i++) {
      codigo += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return codigo;
  };

  const carregarMensagens = async () => {
    try {
      const { data, error } = await supabase
        .from('mensagens')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setMensagens((data || []).map(msg => ({
        ...msg,
        status: msg.status as 'Novo' | 'Entregue'
      })));
    } catch (error) {
      console.error('Erro ao carregar mensagens:', error);
      toast({
        title: "Erro",
        description: "Não foi possível carregar as mensagens.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  // Corrigindo o tipo do parâmetro para não incluir 'codigo'
  const adicionarMensagem = async (novaMensagem: Omit<MensagemSupabase, 'id' | 'created_at' | 'updated_at' | 'codigo' | 'status'>) => {
    try {
      let codigo = gerarCodigoUnico();
      
      // Verificar se o código já existe e gerar um novo se necessário
      let codigoExiste = true;
      while (codigoExiste) {
        const { data: existingMsg } = await supabase
          .from('mensagens')
          .select('id')
          .eq('codigo', codigo)
          .maybeSingle();
        
        if (!existingMsg) {
          codigoExiste = false;
        } else {
          codigo = gerarCodigoUnico();
        }
      }

      const { data, error } = await supabase
        .from('mensagens')
        .insert([{ ...novaMensagem, codigo, status: 'Novo' }])
        .select()
        .single();

      if (error) throw error;
      
      const typedData = {
        ...data,
        status: data.status as 'Novo' | 'Entregue'
      };
      
      setMensagens(prev => [typedData, ...prev]);
      return typedData;
    } catch (error) {
      console.error('Erro ao adicionar mensagem:', error);
      toast({
        title: "Erro",
        description: "Não foi possível salvar a mensagem.",
        variant: "destructive"
      });
      throw error;
    }
  };

  const atualizarStatusMensagem = async (id: string, status: 'Novo' | 'Entregue') => {
    try {
      const { error } = await supabase
        .from('mensagens')
        .update({ status })
        .eq('id', id);

      if (error) throw error;
      
      setMensagens(prev => 
        prev.map(msg => 
          msg.id === id ? { ...msg, status } : msg
        )
      );
    } catch (error) {
      console.error('Erro ao atualizar status:', error);
      toast({
        title: "Erro",
        description: "Não foi possível atualizar o status da mensagem.",
        variant: "destructive"
      });
      throw error;
    }
  };

  const buscarMensagemPorCodigo = async (codigo: string): Promise<MensagemSupabase | null> => {
    try {
      const { data, error } = await supabase
        .from('mensagens')
        .select('*')
        .eq('codigo', codigo.toUpperCase())
        .maybeSingle();

      if (error && error.code !== 'PGRST116') throw error;
      
      if (data) {
        return {
          ...data,
          status: data.status as 'Novo' | 'Entregue'
        };
      }
      
      return null;
    } catch (error) {
      console.error('Erro ao buscar mensagem por código:', error);
      throw error;
    }
  };

  const gerarCodigoParaMensagem = async (mensagemId: string): Promise<string> => {
    try {
      // Verificar se a mensagem já tem um código
      const { data: mensagemExistente } = await supabase
        .from('mensagens')
        .select('codigo')
        .eq('id', mensagemId)
        .single();

      if (mensagemExistente?.codigo) {
        return mensagemExistente.codigo;
      }

      // Gerar novo código único
      let codigo = gerarCodigoUnico();
      let codigoExiste = true;
      
      while (codigoExiste) {
        const { data: existingMsg } = await supabase
          .from('mensagens')
          .select('id')
          .eq('codigo', codigo)
          .maybeSingle();
        
        if (!existingMsg) {
          codigoExiste = false;
        } else {
          codigo = gerarCodigoUnico();
        }
      }

      // Salvar o código na mensagem
      const { error } = await supabase
        .from('mensagens')
        .update({ codigo })
        .eq('id', mensagemId);

      if (error) throw error;

      // Atualizar estado local
      setMensagens(prev => 
        prev.map(msg => 
          msg.id === mensagemId ? { ...msg, codigo } : msg
        )
      );

      return codigo;
    } catch (error) {
      console.error('Erro ao gerar código para mensagem:', error);
      throw error;
    }
  };

  useEffect(() => {
    carregarMensagens();
  }, []);

  return {
    mensagens,
    loading,
    adicionarMensagem,
    atualizarStatusMensagem,
    carregarMensagens,
    buscarMensagemPorCodigo,
    gerarCodigoParaMensagem
  };
};
