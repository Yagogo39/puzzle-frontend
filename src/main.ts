import './style.css'

const botonResolver = document.getElementById('btn-resolver') as HTMLButtonElement
const botonlimpiar = document.getElementById('btn-limpiar') as HTMLButtonElement
const resultadoDiv = document.getElementById('resultado') as HTMLDivElement

botonResolver?.addEventListener('click', async() => {
  const estadoInicial = document.getElementById('estado-inicial') as HTMLInputElement
  const estadoObjetivo = document.getElementById('estado-objetivo') as HTMLInputElement


  if (!estadoInicial.value || !estadoObjetivo.value) {
    alert("Por favor, ingresa ambos estados.")
    return
  }

  const estado_inicial = estadoInicial.value.split(',').map(num => parseInt(num.trim()))
  const solucion = estadoObjetivo.value.split(',').map(num => parseInt(num.trim()))

  botonResolver.disabled = true
  botonResolver.textContent = "Resolviendo..."
  botonlimpiar.disabled = true

  try {
    const response = await fetch(
      "https://puzzle-api-bvz1.onrender.com/api/buscar",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ estado_inicial, solucion })
      }
    )

    const data = await response.json()

    if(response.ok) {

      const pasos = data.ruta
        .map((paso: number[]) => `[${paso.join(', ')}]`)
        .join(" → ")
      resultadoDiv.innerHTML = `
        <h2 class="text-2xl font-bold mb-4 text-green-500">Solución Encontrada (${data.ruta.length} estados):</h2>
        <div class="bg-gray-900 p-4 rounded-lg border border-gray-700 overflow-x-auto">
          <p class="font-mono text-sm text-blue-300 whitespace-nowrap">
            ${pasos}
          </p>
        </div>
      `
      const listaHTML = data.ruta
        .map((paso: number[]) => `
          <li class="flex items-center space-x-4 p-2 border-b border-gray-700 last:border-0">
            <span class="font-mono text-gray-200 bg-gray-800 px-3 py-1 rounded shadow-inner">
              [ ${paso.join(', ')} ]
            </span>
          </li>
        `)
        .join('')

      resultadoDiv.innerHTML = `
        <h2 class="text-2xl font-bold mb-4 text-green-500 flex justify-between">
          <span>Solución Encontrada</span>
        </h2>
        <ul class="bg-gray-900 rounded-xl border border-gray-700 max-h-96 overflow-y-auto custom-scrollbar">
          ${listaHTML}
        </ul>
      `
    } else {
      resultadoDiv.innerHTML = `
        <h2 class="text-2xl font-bold mb-4 text-red-500">Error:</h2>
        <p class="text-lg">${data.error || "No se encontró solución."}</p>
      `
    }
    
  } catch (error: any) {
    resultadoDiv.innerHTML = `
      <h2 class="text-2xl font-bold mb-4 text-red-500">Error:</h2>
      <p class="text-lg">${error.message}</p>
    `;
  } finally{
    botonResolver.disabled = false
    botonResolver.textContent = "Resolver"
    botonlimpiar.disabled = false
  }

})

botonlimpiar?.addEventListener('click', async() => {
  const estadoInicial = document.getElementById('estado-inicial') as HTMLInputElement
  const estadoObjetivo = document.getElementById('estado-objetivo') as HTMLInputElement

  estadoInicial.value = ''
  estadoObjetivo.value = ''
  resultadoDiv.innerHTML = ''

})
