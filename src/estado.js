
export const estadoInicial = {
    question: '',
    isMultistep: false,
    subquestions: [],
    currentStep: 0,
    query: '',
    subqueries: [],
    resultado:  [],
    resultados: [],
    resposta: ''
};



export function atualizarEstadoComPlanejamento(estado, planejamento) {
    return {
        ...estado,
        isMultistep: planejamento.isMultistep,
        subquestions: planejamento.subquestions,
        currentStep: 0
    };
}


export function atualizarEstadoComSQL(estado, sql) {
    if (estado.isMultistep) {
        return {
            ...estado,
            subqueries: [
                ...estado.subqueries,
                sql
            ]
        };
    }

    return {
        ...estado,
        query: sql
    };
}

