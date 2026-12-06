
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator
} from 'react-native';

export default function HomeScreen({
  atividades = [],
  onNovaAtividade,
  onEditarAtividade,
  onExcluirAtividade,
  onAlterarStatus,
  carregando = false,
  erroCarregamento = false,
  onTentarNovamente,
  processando = false
}) {
  const pendentes = atividades.filter(
    atividade => atividade.status === 'Pendente'
  ).length;

  const concluidas = atividades.filter(
    atividade => atividade.status === 'Concluída'
  ).length;

  function formatarData(data) {
    if (!data) return 'Não informada';

    const dataFormatada = String(data).substring(0, 10);
    const partes = dataFormatada.split('-');

    if (partes.length === 3) {
      return `${partes[2]}/${partes[1]}/${partes[0]}`;
    }

    return dataFormatada;
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
    >
      <View style={styles.content}>

        {/* Cabeçalho */}
        <View style={styles.header}>
          <Text style={styles.logo}>Clube de Estudos</Text>

          <Text style={styles.greeting}>
            Olá! Vamos estudar?
          </Text>

          <Text style={styles.subtitle}>
            Organize suas tarefas e acompanhe seus estudos.
          </Text>
        </View>

        {/* Resumo */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Resumo das atividades
          </Text>
        </View>

        <View style={styles.summary}>
          <View style={styles.summaryCard}>
            <View style={styles.summaryIconPending}>
              <Text style={styles.summaryIconText}>◷</Text>
            </View>

            <Text style={styles.number}>{pendentes}</Text>

            <Text style={styles.summaryLabel}>
              Pendentes
            </Text>
          </View>

          <View style={styles.summaryCard}>
            <View style={styles.summaryIconCompleted}>
              <Text style={styles.summaryIconText}>✓</Text>
            </View>

            <Text style={styles.number}>{concluidas}</Text>

            <Text style={styles.summaryLabel}>
              Concluídas
            </Text>
          </View>
        </View>

        {/* Botão de cadastro */}
        <TouchableOpacity
          style={[
            styles.addButton,
            processando && styles.disabledButton
          ]}
          onPress={onNovaAtividade}
          activeOpacity={0.85}
          disabled={processando}
        >
          <Text style={styles.addButtonText}>
            + Nova atividade
          </Text>
        </TouchableOpacity>

        {/* Lista de atividades */}
        <View style={styles.activityHeader}>
          <Text style={styles.sectionTitle}>
            Minhas atividades
          </Text>

          <Text style={styles.counter}>
            {atividades.length}{' '}
            {atividades.length === 1 ? 'atividade' : 'atividades'}
          </Text>
        </View>

        {/* Indicador discreto de atualização */}
        {processando && (
          <View style={styles.updatingContainer}>
            <ActivityIndicator
              size="small"
              color="#1E5BBA"
            />

            <Text style={styles.updatingText}>
              Atualizando atividades...
            </Text>
          </View>
        )}

        {/* Carregamento inicial */}
        {carregando ? (
          <View style={styles.messageCard}>
            <ActivityIndicator
              size="small"
              color="#1E5BBA"
            />

            <Text style={styles.messageText}>
              Carregando suas atividades...
            </Text>
          </View>

        ) : erroCarregamento ? (

          /* Erro de conexão */
          <View style={styles.messageCard}>
            <Text style={styles.errorTitle}>
              Não foi possível carregar as atividades.
            </Text>

            <Text style={styles.empty}>
              Verifique sua conexão e tente novamente.
            </Text>

            <TouchableOpacity
              style={styles.retryButton}
              onPress={onTentarNovamente}
              disabled={processando}
            >
              <Text style={styles.retryButtonText}>
                Tentar novamente
              </Text>
            </TouchableOpacity>
          </View>

        ) : atividades.length === 0 ? (

          /* Lista vazia */
          <View style={styles.emptyCard}>
            <Text style={styles.emptyIcon}>＋</Text>

            <Text style={styles.emptyTitle}>
              Nenhuma atividade ainda
            </Text>

            <Text style={styles.empty}>
              Cadastre sua primeira atividade e comece a organizar seus estudos.
            </Text>

            <TouchableOpacity
              style={styles.emptyButton}
              onPress={onNovaAtividade}
              disabled={processando}
            >
              <Text style={styles.emptyButtonText}>
                Criar primeira atividade
              </Text>
            </TouchableOpacity>
          </View>

        ) : (

          /* Atividades cadastradas */
          atividades.map((atividade, index) => (
            <View
              style={styles.activityCard}
              key={atividade._id || index}
            >
              {/* Título e status */}
              <View style={styles.cardHeader}>
                <View style={styles.titleContainer}>
                  <Text style={styles.activityTitle}>
                    {atividade.titulo}
                  </Text>

                  <Text style={styles.subject}>
                    {atividade.disciplina}
                  </Text>
                </View>

                <View
                  style={[
                    styles.statusBadge,
                    atividade.status === 'Concluída'
                      ? styles.completedBadge
                      : styles.pendingBadge
                  ]}
                >
                  <Text
                    style={[
                      styles.statusBadgeText,
                      atividade.status === 'Concluída'
                        ? styles.completedBadgeText
                        : styles.pendingBadgeText
                    ]}
                  >
                    {atividade.status}
                  </Text>
                </View>
              </View>

              {/* Descrição */}
              {atividade.descricao ? (
                <Text style={styles.description}>
                  {atividade.descricao}
                </Text>
              ) : null}

              <View style={styles.divider} />

              {/* Informações */}
              <View style={styles.details}>
                <View>
                  <Text style={styles.detailLabel}>
                    DATA DE ENTREGA
                  </Text>

                  <Text style={styles.detailText}>
                    {formatarData(atividade.dataEntrega)}
                  </Text>
                </View>

                <View style={styles.priorityContainer}>
                  <Text style={styles.detailLabel}>
                    PRIORIDADE
                  </Text>

                  <Text
                    style={[
                      styles.priority,
                      atividade.prioridade === 'Alta' && styles.high,
                      atividade.prioridade === 'Média' && styles.medium,
                      atividade.prioridade === 'Baixa' && styles.low
                    ]}
                  >
                    {atividade.prioridade}
                  </Text>
                </View>
              </View>

              {/* Ações */}
              <TouchableOpacity
                style={[
                  styles.statusButton,
                  atividade.status === 'Concluída' &&
                    styles.reopenButton,
                  processando && styles.disabledButton
                ]}
                onPress={() => onAlterarStatus(atividade)}
                disabled={processando}
              >
                <Text style={styles.statusButtonText}>
                  {atividade.status === 'Concluída'
                    ? '↻  Reabrir atividade'
                    : '✓  Marcar como concluída'}
                </Text>
              </TouchableOpacity>

              <View style={styles.actions}>
                <TouchableOpacity
                  style={[
                    styles.editButton,
                    processando && styles.disabledButton
                  ]}
                  onPress={() => onEditarAtividade(index)}
                  disabled={processando}
                >
                  <Text style={styles.editButtonText}>
                    Editar
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.deleteButton,
                    processando && styles.disabledButton
                  ]}
                  onPress={() => onExcluirAtividade(index)}
                  disabled={processando}
                >
                  <Text style={styles.deleteButtonText}>
                    Excluir
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}

        <Text style={styles.footer}>
          Clube de Estudos · Organize seus estudos.
        </Text>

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
    maxWidth: 850,
    alignSelf: 'center',
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 35,
  },
  header: {
    marginBottom: 30,
  },
  logo: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1E5BBA',
    marginBottom: 25,
  },
  greeting: {
    fontSize: 30,
    fontWeight: '700',
    color: '#022448',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
    color: '#43474E',
  },
  sectionHeader: {
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#022448',
  },
  summary: {
    flexDirection: 'row',
    gap: 14,
    marginBottom: 22,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 19,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#E3E8F0',
  },
  summaryIconPending: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: '#FEF3E2',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  summaryIconCompleted: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: '#E6F4EA',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  summaryIconText: {
    fontSize: 19,
    fontWeight: '700',
    color: '#022448',
  },
  number: {
    fontSize: 29,
    fontWeight: '700',
    color: '#022448',
    marginBottom: 3,
  },
  summaryLabel: {
    fontSize: 14,
    color: '#43474E',
  },
  addButton: {
    backgroundColor: '#022448',
    paddingVertical: 16,
    borderRadius: 11,
    alignItems: 'center',
    marginBottom: 32,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  activityHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
    gap: 10,
  },
  counter: {
    color: '#64748B',
    fontSize: 13,
  },
  updatingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    marginBottom: 14,
    paddingVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: '#EBF2FF',
    borderRadius: 9,
  },
  updatingText: {
    fontSize: 13,
    color: '#1E5BBA',
    fontWeight: '600',
  },
  messageCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#E3E8F0',
    padding: 25,
    alignItems: 'center',
    gap: 12,
  },
  messageText: {
    color: '#64748B',
    fontSize: 14,
  },
  errorTitle: {
    color: '#BA1A1A',
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
  },
  retryButton: {
    backgroundColor: '#022448',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 9,
    marginTop: 5,
  },
  retryButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  activityCard: {
    backgroundColor: '#FFFFFF',
    padding: 19,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#E3E8F0',
    marginBottom: 14,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
  },
  titleContainer: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#022448',
    marginBottom: 5,
  },
  subject: {
    fontSize: 14,
    color: '#64748B',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },
  pendingBadge: {
    backgroundColor: '#FEF3E2',
  },
  completedBadge: {
    backgroundColor: '#E6F4EA',
  },
  statusBadgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  pendingBadgeText: {
    color: '#9A5B13',
  },
  completedBadgeText: {
    color: '#157347',
  },
  description: {
    fontSize: 14,
    lineHeight: 21,
    color: '#43474E',
    marginTop: 15,
  },
  divider: {
    height: 1,
    backgroundColor: '#E8ECF2',
    marginVertical: 16,
  },
  details: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  detailLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#74777F',
    marginBottom: 6,
    letterSpacing: 0.5,
  },
  detailText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#191C1E',
  },
  priorityContainer: {
    alignItems: 'flex-end',
  },
  priority: {
    fontSize: 12,
    fontWeight: '700',
    paddingVertical: 5,
    paddingHorizontal: 11,
    borderRadius: 20,
    overflow: 'hidden',
  },
  high: {
    backgroundColor: '#FFEDEA',
    color: '#BA1A1A',
  },
  medium: {
    backgroundColor: '#FEF3E2',
    color: '#9A5B13',
  },
  low: {
    backgroundColor: '#E6F4EA',
    color: '#157347',
  },
  statusButton: {
    padding: 12,
    borderRadius: 9,
    backgroundColor: '#E6F4EA',
    alignItems: 'center',
  },
  reopenButton: {
    backgroundColor: '#EBF2FF',
  },
  statusButtonText: {
    color: '#022448',
    fontWeight: '700',
    fontSize: 13,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 10,
  },
  editButton: {
    flex: 1,
    padding: 11,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: '#1E5BBA',
    alignItems: 'center',
  },
  editButtonText: {
    color: '#1E5BBA',
    fontWeight: '700',
    fontSize: 13,
  },
  deleteButton: {
    flex: 1,
    padding: 11,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: '#BA1A1A',
    alignItems: 'center',
  },
  deleteButtonText: {
    color: '#BA1A1A',
    fontWeight: '700',
    fontSize: 13,
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#E3E8F0',
    padding: 25,
    alignItems: 'center',
  },
  emptyIcon: {
    fontSize: 35,
    color: '#1E5BBA',
    marginBottom: 10,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#022448',
    marginBottom: 8,
  },
  empty: {
    color: '#64748B',
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
  },
  emptyButton: {
    backgroundColor: '#022448',
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 9,
    marginTop: 18,
  },
  emptyButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  disabledButton: {
    opacity: 0.5,
  },
  footer: {
    textAlign: 'center',
    color: '#74777F',
    fontSize: 12,
    marginTop: 25,
  },
});
