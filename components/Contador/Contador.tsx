
'use client'

import { useState, useEffect } from 'react'

export default function Contador() {

    const [contador, setContador] = useState(0)
    const [historico, setHistorico] = useState<number[]>([0])
    const [carregado, setCarregado] = useState(false)

    // Carregar os dados guardados
    useEffect(() => {
        const valor = localStorage.getItem('contador')
        const lista = localStorage.getItem('historico')

        if (valor !== null) {
            const numero = Number(valor)

            if (numero >= 0 && numero <= 10) {
                setContador(numero)
            }
        }

        if (lista !== null) {
            setHistorico(JSON.parse(lista))
        }

        setCarregado(true)
    }, [])

    // Guardar os dados sempre que mudam
    useEffect(() => {
        if (carregado) {
            localStorage.setItem('contador', contador.toString())
            localStorage.setItem('historico', JSON.stringify(historico))
        }
    }, [contador, historico, carregado])

    // Incrementar
    function incrementar() {
        if (contador < 10) {
            const novoValor = contador + 1
            setContador(novoValor)
            setHistorico([...historico, novoValor])
        }
    }

    // Decrementar
    function decrementar() {
        if (contador > 0) {
            const novoValor = contador - 1
            setContador(novoValor)
            setHistorico([...historico, novoValor])
        }
    }

    // Reset
    function reset() {
        setContador(0)
        setHistorico([])
      
    }

    // Definir a cor
    function obterCor() {
        if (contador <= 3) return 'red'
        if (contador <= 7) return 'orange'
        return 'green'
    }

    return (
        <div>
            <h1>Contador</h1>

            <h2 style={{ color: obterCor() }}>
                {contador}
            </h2>

            <div style={{ display: 'flex', gap: '12px', margin: '20px 0' }}>
              <button
                onClick={incrementar} disabled={contador ===10}
                style={{ padding: '10px 20px', cursor: 'pointer' }}>
                Incrementar
              </button>

              <button
                onClick={decrementar} disabled={contador ===10}
                style={{ padding: '10px 20px', cursor: 'pointer' }}>
                Decrementar
              </button>

              <button
                onClick={reset}
                style={{ padding: '10px 20px', cursor: 'pointer' }}>
                Reset
              </button>
            </div>

            <h3>Histórico</h3>

            <ul>
                {historico.map((valor, index) => (
                    <li key={index}>{valor}</li>
                ))}
            </ul>
        </div>
    )
}