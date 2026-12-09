import { type Organization, type TurmaType } from "~~/shared/types/organization"


export const useMatriculas = () => {
    const { enviarAgendamento } = useEmail()

    const enviando = ref(false)
    const mensagemEnvio = ref('')

    const formDraft = ref<{
        nome: string,
        whatsapp: string,
        email: string,
    }>({
        nome: '',
        whatsapp: '',
        email: ''
    })

    const clearFormDraft = () => {
        formDraft.value.nome = ''
        formDraft.value.whatsapp = ''
        formDraft.value.email = ''
    }

    const { data: unidadesData } = useOrganizationsByType('vestibulares')

    const unidades = computed<Organization[]>(() => unidadesData.value ?? [])

    const unidadeSelecionada = useState<string | null>('matriculas:unidade', () => null)
    const cursosVisiveis = useState<boolean>('matriculas:lista-aberta', () => false)
    const cursoSelecionado = useState<TurmaType | null>('matriculas:curso', () => null)

    const unidadeAtual = computed(() =>
        unidades.value.find((unidade) => unidade.slug === unidadeSelecionada.value)
    )

    const cursos = computed(() => unidadeAtual.value?.cursos ?? [])

    const selecionarUnidade = (slug: string) => {
        unidadeSelecionada.value = slug
        cursosVisiveis.value = false
    }

    const fecharModal = () => {
        cursoSelecionado.value = null
    }


    const enviarMatricula = async (unidade?: Organization, curso?: TurmaType) => {
        const unidadeMatricula = unidade ?? unidadeAtual.value
        const cursoMatricula = curso ?? cursoSelecionado.value

        if (!unidadeMatricula || !cursoMatricula) return

        enviando.value = true
        mensagemEnvio.value = ''
        try {
            await enviarAgendamento({
                nome: formDraft.value.nome,
                cidade: unidadeMatricula.city,
                nivel: cursoMatricula.titulo,
                whatsapp: formDraft.value.whatsapp,
                email: formDraft.value.email,
            })
            mensagemEnvio.value = 'Pré-matrícula enviada com sucesso.'
            clearFormDraft()
        } catch {
            mensagemEnvio.value = 'Não foi possível enviar sua pré-matrícula.'
        } finally {
            enviando.value = false
        }
    }


    return {
        enviarMatricula, 
        selecionarUnidade, 
        fecharModal, 
        clearFormDraft,
        formDraft,
        enviando,
        mensagemEnvio,
        cursos, 
        cursosVisiveis,
        cursoSelecionado,
        unidadeAtual, 
        unidades, 
        unidadeSelecionada,
    }
}