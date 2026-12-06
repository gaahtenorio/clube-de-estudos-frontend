
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Platform,
  Alert,
  ActivityIndicator
} from 'react-native';

export default function CadastroAtividadeScreen({
  onVoltar,
  onSalvar,
  atividadeEdicao,
  salvando = false
}) {
  const [titulo, setTitulo] = useState(atividadeEdicao?.titulo || '');
  const [descricao, setDescricao] = useState(atividadeEdicao?.descricao || '');
  const [disciplina, setDisciplina] = useState(atividadeEdicao?.disciplina || '');
  const [dataEntrega, setDataEntrega] = useState(
    atividadeEdicao?.dataEntrega?.substring(0, 10) || ''
  );
  const [prioridade, setPrioridade] = useState(
    atividadeEdicao?.prioridade || 'Média'
  );

  function mostrarErro(mensagem) {
    if (Platform.OS === 'web') {
      window.alert(mensagem);
    } else {
      Alert.alert('Atenção', mensagem);
    }
  }

  // Verifica se a data existe e está no formato AAAA-MM-DD
  function validarData(data) {
    const formato = /^\d{4}-\d{2}-\d{2}$/;

    if (!formato.test(data)) {
      return false;
    }

    const [ano, mes, dia] = data.split('-').map(Number);

    const dataVerificada = new Date(
      Date.UTC(ano, mes - 1, dia)
    );

    return (
      dataVerificada.getUTCFullYear() === ano &&
      dataVerificada.getUTCMonth() === mes - 1 &&
      dataVerificada.getUTCDate() === dia
    );
  }

  // Validar e enviar os dados
  function salvarAtividade() {
    if (salvando) return;

    if (!titulo.trim()) {
      mostrarErro('Informe o título da atividade.');
      return;
    }

    if (!disciplina.trim()) {
      mostrarErro('Informe a disciplina.');
      return;
    }

    if (!dataEntrega.trim()) {
      mostrarErro('Informe a data de entrega.');
      return;
    }

    if (!validarData(dataEntrega.trim())) {
      mostrarErro(
        'Informe uma data válida no formato AAAA-MM-DD.'
      );
      return;
    }

    onSalvar({
      ...atividadeEdicao,
      titulo: titulo.trim(),
      descricao: descricao.trim(),
      disciplina: disciplina.trim(),
      dataEntrega: dataEntrega.trim(),
      prioridade,
      status: atividadeEdicao?.status || 'Pendente'
    });
  }

  const prioridades = [
    { nome: 'Baixa', selecionada: styles.lowSelected },
    { nome: 'Média', selecionada: styles.mediumSelected },
    { nome: 'Alta', selecionada: styles.highSelected }
  ];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.content}>

        {/* Cabeçalho */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <TouchableOpacity
              style={[
                styles.backButton,
                salvando && styles.disabledButton
              ]}
              onPress={onVoltar}
              disabled={salvando}
            >
              <Text style={styles.backIcon}>‹</Text>
            </TouchableOpacity>

            <View style={styles.headerTitles}>
              <Text style={styles.brand}>Clube de Estudos</Text>

              <Text style={styles.title}>
                {atividadeEdicao ? 'Editar atividade' : 'Nova atividade'}
              </Text>
            </View>
          </View>

          <Text style={styles.subtitle}>
            {atividadeEdicao
              ? 'Atualize os dados da atividade selecionada e salve as alterações.'
              : 'Preencha os dados para organizar sua próxima atividade.'}
          </Text>
        </View>

        {/* Formulário */}
        <View style={styles.form}>

          <View style={styles.field}>
            <Text style={styles.label}>Título *</Text>

            <TextInput
              style={styles.input}
              placeholder="Ex.: Finalizar trabalho"
              placeholderTextColor="#74777F"
              value={titulo}
              onChangeText={setTitulo}
              editable={!salvando}
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Disciplina *</Text>

            <TextInput
              style={styles.input}
              placeholder="Ex.: Banco de Dados"
              placeholderTextColor="#74777F"
              value={disciplina}
              onChangeText={setDisciplina}
              editable={!salvando}
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Descrição</Text>

            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Descreva sua atividade"
              placeholderTextColor="#74777F"
              value={descricao}
              onChangeText={setDescricao}
              multiline
              textAlignVertical="top"
              editable={!salvando}
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Data de entrega *</Text>

            <TextInput
              style={styles.input}
              placeholder="AAAA-MM-DD"
              placeholderTextColor="#74777F"
              value={dataEntrega}
              onChangeText={setDataEntrega}
              keyboardType="numeric"
              maxLength={10}
              editable={!salvando}
            />
          </View>

          {/* Prioridade */}
          <View style={styles.field}>
            <Text style={styles.label}>Prioridade</Text>

            <View style={styles.priorities}>
              {prioridades.map((item) => {
                const selecionada = prioridade === item.nome;

                return (
                  <TouchableOpacity
                    key={item.nome}
                    style={[
                      styles.priorityButton,
                      selecionada && item.selecionada,
                      salvando && styles.disabledButton
                    ]}
                    onPress={() => setPrioridade(item.nome)}
                    disabled={salvando}
                  >
                    <Text
                      style={[
                        styles.priorityText,
                        selecionada && styles.selectedPriorityText
                      ]}
                    >
                      {item.nome}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Botões */}
          <View style={styles.actions}>
            <TouchableOpacity
              style={[
                styles.saveButton,
                salvando && styles.savingButton
              ]}
              onPress={salvarAtividade}
              disabled={salvando}
            >
              {salvando ? (
                <View style={styles.savingContent}>
                  <ActivityIndicator
                    size="small"
                    color="#FFFFFF"
                  />
                  <Text style={styles.saveButtonText}>
                    Salvando...
                  </Text>
                </View>
              ) : (
                <Text style={styles.saveButtonText}>
                  {atividadeEdicao
                    ? 'Salvar alterações'
                    : 'Salvar atividade'}
                </Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.cancelButton,
                salvando && styles.disabledButton
              ]}
              onPress={onVoltar}
              disabled={salvando}
            >
              <Text style={styles.cancelButtonText}>Voltar</Text>
            </TouchableOpacity>
          </View>

        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F9FC',
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    width: '100%',
    maxWidth: 650,
    alignSelf: 'center',
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
  header: {
    marginBottom: 24,
    gap: 14,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D5DAE2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    fontSize: 30,
    color: '#022448',
    lineHeight: 34,
    marginTop: -3,
  },
  headerTitles: {
    flex: 1,
  },
  brand: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1E5BBA',
    marginBottom: 3,
  },
  title: {
    fontSize: 25,
    fontWeight: '700',
    color: '#191C1E',
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 21,
    color: '#43474E',
  },
  form: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D5DAE2',
    borderRadius: 16,
    padding: 22,
    gap: 20,
    ...Platform.select({
      web: {
        boxShadow: '0px 2px 10px rgba(2, 36, 72, 0.04)'
      },
      default: {
        elevation: 2
      }
    }),
  },
  field: {
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#191C1E',
  },
  input: {
    width: '100%',
    backgroundColor: '#F7F9FC',
    borderWidth: 1,
    borderColor: '#D5DAE2',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 13,
    fontSize: 15,
    color: '#191C1E',
  },
  textArea: {
    height: 105,
    paddingTop: 13,
  },
  priorities: {
    flexDirection: 'row',
    gap: 8,
  },
  priorityButton: {
    flex: 1,
    paddingVertical: 13,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#D5DAE2',
    backgroundColor: '#F7F9FC',
    alignItems: 'center',
  },
  priorityText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#43474E',
  },
  lowSelected: {
    backgroundColor: '#E6F4EA',
    borderColor: '#157347',
  },
  mediumSelected: {
    backgroundColor: '#FEF3E2',
    borderColor: '#9A5B13',
  },
  highSelected: {
    backgroundColor: '#FFEDEA',
    borderColor: '#BA1A1A',
  },
  selectedPriorityText: {
    color: '#191C1E',
  },
  actions: {
    gap: 12,
    marginTop: 4,
  },
  saveButton: {
    backgroundColor: '#022448',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 50,
  },
  savingButton: {
    opacity: 0.85,
  },
  savingContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  cancelButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D5DAE2',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#022448',
    fontSize: 15,
    fontWeight: '600',
  },
  disabledButton: {
    opacity: 0.5,
  },
});
