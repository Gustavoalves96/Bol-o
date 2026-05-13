import { useState } from "react"
import { useForm } from "react-hook-form"

function App() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm()
  
  const [apostas, setApostas] = useState(() => {
    const dados = localStorage.getItem("apostas_copa2026")
    return dados ? JSON.parse(dados) : []
  })

  const [mostrarSpam, setMostrarSpam] = useState(false)
  const [mostrarResultado, setMostrarResultado] = useState(false)
  const [mostrarSelecaoCampeao, setMostrarSelecaoCampeao] = useState(false)
  const [ganhadores, setGanhadores] = useState([])
  const [campeaoSelecionado, setCampeaoSelecionado] = useState("")
  const [campeaoSimulado, setCampeaoSimulado] = useState("")

  const selecoes = [
    "Argentina",
    "Brasil",
    "França",
    "Alemanha",
    "Espanha",
    "Portugal",
    "Inglaterra",
    "Holanda",
    "Itália",
    "Bélgica",
    "Uruguai",
    "México",
    "Japão",
    "Coreia do Sul",
    "Marrocos",
    "Senegal",
    "Outra"
  ]

  function cadastraAposta(dados) {
    const nome = dados.nome
    const selecao = dados.selecao
    const valor = parseFloat(dados.valor)

    if (valor < 10) {
      alert("O valor mínimo da aposta é R$ 10,00")
      return
    }

    const proximoId = apostas.reduce(
      (maiorId, aposta) => Math.max(maiorId, Number(aposta.id) || 0),
      0
    ) + 1

    const apostas2 = [...apostas, {
      id: proximoId,
      nome,
      selecao,
      valor
    }]  
    setApostas(apostas2)

    localStorage.setItem("apostas_copa2026", JSON.stringify(apostas2))
    
    alert("Aposta cadastrada com sucesso!")

    setMostrarSpam(true)

    reset()
  }

  function deleteAposta(id) {
    const apostasFiltered = apostas.filter(aposta => aposta.id !== id)

    setApostas(apostasFiltered)

    localStorage.setItem("apostas_copa2026", JSON.stringify(apostasFiltered))
  }

  function abrirSelecaoCampeao() {
    setCampeaoSelecionado("")
    setMostrarSelecaoCampeao(true)
  }

  function confirmarSimulacao() {
    if (!campeaoSelecionado) {
      alert("Selecione uma seleção para simular o campeão")
      return
    }

    const apostasGanhadores = apostas.filter(aposta => aposta.selecao === campeaoSelecionado)
    const totalPremio = apostas.reduce((total, aposta) => total + aposta.valor, 0)
    const totalApostadoNosGanhadores = apostasGanhadores.reduce((total, aposta) => total + aposta.valor, 0)
    
    const ganhadoresComPremio = apostasGanhadores.map(ganhador => ({
      ...ganhador,
      premio: totalApostadoNosGanhadores > 0
        ? totalPremio * (ganhador.valor / totalApostadoNosGanhadores)
        : 0
    }))
    
    setGanhadores(ganhadoresComPremio)
    setCampeaoSimulado(campeaoSelecionado)
    setMostrarSelecaoCampeao(false)
    setMostrarResultado(true)
  }

  const listaApostas = apostas.map(aposta => (
    <tr className="border-t" key={aposta.id}>
      <td className="p-2">{aposta.nome}</td>

      <td className="p-2">{aposta.selecao}</td>

      <td className="p-2">R$ {aposta.valor.toFixed(2)}</td>

      <td className="p-2">
        <button
          onClick={() => deleteAposta(aposta.id)}
          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-700"
        >
          Deletar
        </button>
      </td>
    </tr>
  ))

  const totalApostado = apostas.reduce((total, aposta) => total + aposta.valor, 0)

  return (
    <div className="min-h-screen bg-linear-to-br from-green-50 to-yellow-50 flex flex-col items-center p-6">

      {mostrarSpam && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center px-4">
          <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-md text-center">
            <img
              src="/mae.jpg"
              alt="Anúncio"
              className="w-full h-56 object-cover rounded-xl mb-4"
            />
            <p className="text-2xl mb-2">🔥</p>
            <h3 className="text-xl font-bold text-gray-900">
              mãe solteira a 10m de você
            </h3>
            <p className="text-gray-600 mt-2">
              Não perca tempo, clique abaixo para falar com ela agora.
            </p>

            <div className="mt-6 flex gap-2 justify-center">
              <button
                type="button"
                onClick={() => window.open("https://api.whatsapp.com/send?text=Oi%2C%20quero%20mandar%20uma%20mensagem!", "_blank")}
                className="bg-pink-600 text-white px-4 py-2 rounded-lg hover:bg-pink-700 font-semibold"
              >
                Mandar mensagem para ela
              </button>

              <button
                type="button"
                onClick={() => setMostrarSpam(false)}
                className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}

      {mostrarResultado && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center px-4">
          <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-md text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
               Resultado da Copa do Mundo 2026
            </h3>
            <p className="text-lg font-semibold text-green-600 mb-4">
              Campeão: {campeaoSimulado}
            </p>
            
            {ganhadores.length === 0 ? (
              <p className="text-gray-600 text-lg mb-6">
               Ninguém sabe apostar. O prêmio acumulou e vai para a próxima copa.
              </p>
            ) : (
              <div className="mb-6">
                <p className="text-gray-700 font-semibold mb-3">
                  Ganhadores ({ganhadores.length}):
                </p>
                <div className="bg-gray-50 rounded-lg p-3 text-left">
                  {ganhadores.map((ganhador, index) => (
                    <div key={ganhador.id} className="py-2 border-b last:border-b-0">
                      <p className="font-semibold text-gray-800">{index + 1}. {ganhador.nome}</p>
                      <p className="text-sm text-gray-600">Prêmio: R$ {ganhador.premio.toFixed(2)}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            <button
              type="button"
              onClick={() => setMostrarResultado(false)}
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 font-semibold w-full"
            >
              Fechar
            </button>
          </div>
        </div>
      )}

      {mostrarSelecaoCampeao && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center px-4">
          <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-md text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Simular Campeão
            </h3>
            <p className="text-gray-600 mb-4">
              Escolha a seleção campeã para calcular os ganhadores.
            </p>

            <div className="mb-6 text-left">
              <label htmlFor="campeao" className="block text-sm font-medium text-gray-700 mb-1">
                Seleção campeã:
              </label>
              <select
                id="campeao"
                className="w-full mt-1 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                value={campeaoSelecionado}
                onChange={(event) => setCampeaoSelecionado(event.target.value)}
              >
                <option value="">-- Selecione uma seleção --</option>
                {selecoes.map(sel => (
                  <option key={sel} value={sel}>{sel}</option>
                ))}
              </select>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={confirmarSimulacao}
                className="flex-1 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 font-semibold"
              >
                Confirmar
              </button>
              <button
                type="button"
                onClick={() => setMostrarSelecaoCampeao(false)}
                className="flex-1 bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
      
      <header className="flex items-center gap-4 mb-6">
        <div className="text-5xl">⚽</div>
        <div>
          <h1 className="text-3xl font-bold text-green-800">Copa do Mundo 2026</h1>
          <h2 className="text-gray-600">Bolão PGG</h2>
        </div>
      </header>

      <form
        className="bg-white p-6 rounded-2xl shadow-md w-full max-w-md mb-8"
        onSubmit={handleSubmit(cadastraAposta)} >

        <p className="mb-4">
          <label htmlFor="nome" className="block text-sm font-medium text-gray-700">
            Nome:
          </label>
          <input
            type="text"
            id="nome"
            className="w-full mt-1 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
            placeholder="Seu nome"
            required
            {...register("nome", { required: "Campo obrigatório" })} />
          {errors.nome && <span className="text-red-500 text-sm">{errors.nome.message}</span>}
        </p>

        <p className="mb-4">
          <label htmlFor="selecao" className="block text-sm font-medium text-gray-700">
            Seleção:
          </label>
          <select
            id="selecao"
            className="w-full mt-1 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
            required 
            {...register("selecao", { required: "Selecione uma seleção" })}>
            <option value="">-- Selecione uma seleção --</option>
            {selecoes.map(sel => (
              <option key={sel} value={sel}>{sel}</option>
            ))}
          </select>
          {errors.selecao && <span className="text-red-500 text-sm">{errors.selecao.message}</span>}
        </p>

        <p className="mb-4">
          <label htmlFor="valor" className="block text-sm font-medium text-gray-700">
            Valor da Aposta (mínimo R$ 10,00):
          </label>
          <input
            type="number"
            id="valor"
            step="0.01"
            min="10"
            className="w-full mt-1 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
            placeholder="10.00"
            required
            {...register("valor", {
              required: "Campo obrigatório",
              min: { value: 10, message: "Valor mínimo é R$ 10,00" }
            })} />
          {errors.valor && <span className="text-red-500 text-sm">{errors.valor.message}</span>}
        </p>

        <div className="flex gap-2">
          <input
            type="submit"
            value="Cadastrar Aposta"
            className="flex-1 bg-green-500 text-white py-2 rounded-lg hover:bg-green-700 cursor-pointer font-semibold" />
        
          <input
            type="reset"
            value="Limpar"
            className="bg-gray-500 text-white py-2 px-4 rounded-lg hover:bg-gray-700 cursor-pointer" />
        </div>
      </form>

      <main className="w-full max-w-4xl">

        <div className="bg-white p-4 rounded-lg shadow mb-4 flex justify-between items-center">
          <h3 className="text-lg font-semibold text-gray-800">
            Total Apostado:
            <span className="text-green-600">
              R$ {totalApostado.toFixed(2)}
            </span>
          </h3>
          <button
            type="button"
            onClick={abrirSelecaoCampeao}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 font-semibold"
          >
            Simular Campeão
          </button>
        </div>

        <h2 className="text-xl font-semibold mb-4 text-gray-800">
          Apostas Cadastradas ({apostas.length})
        </h2>

        {apostas.length === 0 ? (
          <div className="bg-white p-6 rounded-lg shadow text-center text-gray-600">
            <p>Nenhuma aposta cadastrada ainda. Faça sua aposta na Copa do Mundo 2026!</p>
          </div>
        ) : (
          <table className="w-full bg-white rounded-2xl shadow-md overflow-hidden">
            <thead className="bg-green-600 text-white">
              <tr>
                <th className="p-3 text-left">Nome</th>
                <th className="p-3 text-left">Seleção</th>
                <th className="p-3 text-left">Valor</th>
                <th className="p-3 text-center">Ação</th>
              </tr>
            </thead>

            <tbody>
              {listaApostas}
            </tbody>
          </table>
        )}
      </main>
    </div>
  )
}

export default App