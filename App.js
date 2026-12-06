
import React, { useState, useEffect } from 'react';
import {
  Alert,
  Platform
} from 'react-native';

import HomeScreen from './src/screens/HomeScreen';
import CadastroAtividadeScreen from './src/screens/CadastroAtividadeScreen';
import api from './src/services/api';

export default function App() {
  const [tela, setTela] = useState('home');
  const [atividades, setAtividades] = useState([]);
  const [atividadeEdicao, setAtividadeEdicao] = useState(null);

  const [carregando, setCarregando] = useState(true);
  const [processando, setProcessando] = useState(false);
  const [erroCarregamento, setErroCarregamento] = useState(false);

  // Exibir mensagens de erro
  function mostrarMensagem(titulo, mensagem) {
    if (Platform.OS === 'web') {
      window.alert(`${titulo}\n\n${mensagem}`);
    } else {
      Alert.alert(titulo, mensagem);
    }
  }

  // Identificar o tipo de erro retornado pela API
  function obterMensagemErro(error, mensagemPadrao) {
    if (!error.response) {
      return 'Não foi possível conectar ao servidor. Verifique se o backend está funcionando.';
    }

    const mensagemServidor =
      error.response.data?.mensagem ||
      error.response.data?.message;

    if (error.response.status === 400) {
      return mensagemServidor || 'Os dados informados são inválidos.';
    }

    if (error.response.status === 404) {
      return mensagemServidor || 'A atividade não foi encontrada.';
    }

    if (error.response.status >= 500) {
      return 'Ocorreu um problema no servidor. Tente novamente.';
    }

    return mensagemServidor || mensagemPadrao;
  }

  // Buscar atividades do banco de dados
  async function carregarAtividades(exibirErro = true) {
    setCarregando(true);
    setErroCarregamento(false);

    try {
      const resposta = await api.get('/atividades');
      const dados = resposta.data;

      if (Array.isArray(dados)) {
        setAtividades(dados);
      } else if (Array.isArray(dados.atividades)) {
        setAtividades(dados.atividades);
      } else {
        setAtividades([]);
      }

      return true;

    } catch (error) {
      console.error('Erro ao buscar atividades:', error);

      setErroCarregamento(true);

      if (exibirErro) {
        mostrarMensagem(
          'Erro ao carregar atividades',
          obterMensagemErro(
            error,
            'Não foi possível carregar as atividades.'
          )
        );
      }

      return false;

    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarAtividades();
  }, []);

  // Cadastrar atividade
  async function adicionarAtividade(novaAtividade) {
    if (processando) return;

    setProcessando(true);

    try {
      await api.post('/atividades', novaAtividade);

      const carregou = await carregarAtividades(false);

      if (carregou) {
        setTela('home');
      } else {
        mostrarMensagem(
          'Atividade cadastrada',
          'A atividade foi salva, mas não foi possível atualizar a lista. Tente atualizar novamente.'
        );
      }

    } catch (error) {
      console.error('Erro ao cadastrar atividade:', error);

      mostrarMensagem(
        'Erro ao cadastrar',
        obterMensagemErro(
          error,
          'Não foi possível salvar a atividade.'
        )
      );

    } finally {
      setProcessando(false);
    }
  }

  // Abrir atividade para edição
  function editarAtividade(index) {
    if (processando) return;

    const atividade = atividades[index];

    if (!atividade || !atividade._id) {
      mostrarMensagem(
        'Erro',
        'Não foi possível encontrar a atividade selecionada.'
      );
      return;
    }

    setAtividadeEdicao({
      ...atividade,
      dataEntrega: atividade.dataEntrega
        ? atividade.dataEntrega.substring(0, 10)
        : ''
    });

    setTela('editar');
  }

  // Salvar alterações da atividade
  async function salvarEdicao(atividadeAtualizada) {
    if (processando) return;

    if (!atividadeEdicao?._id) {
      mostrarMensagem(
        'Erro',
        'Não foi possível identificar a atividade para edição.'
      );
      return;
    }

    setProcessando(true);

    try {
      await api.put(
        `/atividades/${atividadeEdicao._id}`,
        atividadeAtualizada
      );

      const carregou = await carregarAtividades(false);

      if (carregou) {
        setAtividadeEdicao(null);
        setTela('home');
      } else {
        mostrarMensagem(
          'Alterações salvas',
          'A atividade foi atualizada, mas não foi possível atualizar a lista.'
        );
      }

    } catch (error) {
      console.error('Erro ao atualizar atividade:', error);

      mostrarMensagem(
        'Erro ao atualizar',
        obterMensagemErro(
          error,
          'Não foi possível atualizar a atividade.'
        )
      );

    } finally {
      setProcessando(false);
    }
  }

  // Alterar status da atividade
  async function alterarStatus(atividade) {
    if (processando) return;

    if (!atividade?._id) {
      mostrarMensagem(
        'Erro',
        'Não foi possível identificar a atividade.'
      );
      return;
    }

    setProcessando(true);

    try {
      const novoStatus =
        atividade.status === 'Concluída'
          ? 'Pendente'
          : 'Concluída';

      await api.put(`/atividades/${atividade._id}`, {
        status: novoStatus
      });

      const carregou = await carregarAtividades(false);

      if (!carregou) {
        mostrarMensagem(
          'Status atualizado',
          'A alteração foi salva, mas não foi possível atualizar a lista.'
        );
      }

    } catch (error) {
      console.error('Erro ao alterar status:', error);

      mostrarMensagem(
        'Erro ao alterar status',
        obterMensagemErro(
          error,
          'Não foi possível atualizar o status da atividade.'
        )
      );

    } finally {
      setProcessando(false);
    }
  }

  // Excluir atividade
  function excluirAtividade(index) {
    if (processando) return;

    const atividade = atividades[index];

    if (!atividade || !atividade._id) {
      mostrarMensagem(
        'Erro',
        'Não foi possível encontrar a atividade para exclusão.'
      );
      return;
    }

    async function remover() {
      if (processando) return;

      setProcessando(true);

      try {
        await api.delete(`/atividades/${atividade._id}`);

        const carregou = await carregarAtividades(false);

        if (!carregou) {
          mostrarMensagem(
            'Atividade excluída',
            'A atividade foi excluída, mas não foi possível atualizar a lista.'
          );
        }

      } catch (error) {
        console.error('Erro ao excluir atividade:', error);

        mostrarMensagem(
          'Erro ao excluir',
          obterMensagemErro(
            error,
            'Não foi possível excluir a atividade.'
          )
        );

      } finally {
        setProcessando(false);
      }
    }

    if (Platform.OS === 'web') {
      const confirmar = window.confirm(
        'Tem certeza que deseja excluir esta atividade?'
      );

      if (confirmar) {
        remover();
      }

    } else {
      Alert.alert(
        'Excluir atividade',
        'Tem certeza que deseja excluir esta atividade?',
        [
          {
            text: 'Cancelar',
            style: 'cancel'
          },
          {
            text: 'Excluir',
            style: 'destructive',
            onPress: remover
          }
        ]
      );
    }
  }

  // Carregamento inicial
  if (carregando && tela === 'home') {
    return (
      <HomeScreen
        atividades={[]}
        carregando={true}
        onNovaAtividade={() => setTela('cadastro')}
        onEditarAtividade={editarAtividade}
        onExcluirAtividade={excluirAtividade}
        onAlterarStatus={alterarStatus}
      />
    );
  }

  // Tela de erro no carregamento inicial
  if (erroCarregamento && tela === 'home') {
    return (
      <HomeScreen
        atividades={[]}
        erroCarregamento={true}
        onTentarNovamente={carregarAtividades}
        onNovaAtividade={() => setTela('cadastro')}
        onEditarAtividade={editarAtividade}
        onExcluirAtividade={excluirAtividade}
        onAlterarStatus={alterarStatus}
      />
    );
  }

  // Tela de cadastro ou edição
  if (tela === 'cadastro' || tela === 'editar') {
    return (
      <CadastroAtividadeScreen
        onVoltar={() => {
          if (processando) return;

          setAtividadeEdicao(null);
          setTela('home');
        }}
        onSalvar={
          tela === 'editar'
            ? salvarEdicao
            : adicionarAtividade
        }
        atividadeEdicao={
          tela === 'editar' ? atividadeEdicao : null
        }
        salvando={processando}
      />
    );
  }

  // Tela inicial
  return (
    <HomeScreen
      atividades={atividades}
      carregando={false}
      processando={processando}
      onNovaAtividade={() => setTela('cadastro')}
      onEditarAtividade={editarAtividade}
      onExcluirAtividade={excluirAtividade}
      onAlterarStatus={alterarStatus}
    />
  );
}
