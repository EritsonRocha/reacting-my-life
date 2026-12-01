
'use client'

import { useState } from 'react'

export default function InputPage() {
    const [texto, setTexto] = useState('')
    const [tecnologia, setTecnologia] = useState('React')
    const [tarefa, setTarefa] = useState('')
    const [tarefas, setTarefas] = useState<string[]>([])
    const [editar, setEditar] = useState<number | null>(null)
    const [novoTexto, setNovoTexto] = useState('')

    function adicionar() {
        if (tarefa.trim() !== '') {
            setTarefas([...tarefas, tarefa])
            setTarefa('')
        }
    }

    function apagar(index: number) {
        setTarefas(tarefas.filter((_, i) => i !== index))
    }

    function guardar(index: number) {
        const lista = [...tarefas]
        lista[index] = novoTexto
        setTarefas(lista)
        setEditar(null)
    }

    return (
        <main>
            <h1>Inputs</h1>

            <h2>Input de texto</h2>
            <input
                type="text"
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
                placeholder="Escreve alguma coisa..."
            />
            <p>{texto}</p>

            <h2>Tecnologias</h2>
            <select
                value={tecnologia}
                onChange={(e) => setTecnologia(e.target.value)}
            >
                <option>React</option>
                <option>JavaScript</option>
                <option>TypeScript</option>
                <option>Python</option>
                <option>Java</option>
                <option>Kotlin</option>
            </select>
            <p>Tecnologia selecionada: {tecnologia}</p>

            <h2>Lista de tarefas</h2>
            <input
                value={tarefa}
                onChange={(e) => setTarefa(e.target.value)}
                placeholder="Nova tarefa..."
            />
            <button onClick={adicionar}>Adicionar</button>

            <ul>
                {tarefas.map((item, index) => (
                    <li key={index}>
                        {editar === index ? (
                            <>
                                <input
                                    value={novoTexto}
                                    onChange={(e) => setNovoTexto(e.target.value)}
                                />
                                <button onClick={() => guardar(index)}>Guardar</button>
                            </>
                        ) : (
                            <>
                                {item}
                                <button onClick={() => {
                                    setEditar(index)
                                    setNovoTexto(item)}}
                                    style={{ padding: '10px 20px', cursor: 'pointer' }}>
                                    Editar
                                </button>
                                <button onClick={() => apagar(index)}>
                                    Apagar
                                </button>
                            </>
                        )}
                    </li>
                ))}
            </ul>
        </main>
    )
}
