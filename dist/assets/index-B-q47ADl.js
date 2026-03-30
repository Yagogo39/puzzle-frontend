(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=document.getElementById(`btn-resolver`),t=document.getElementById(`btn-limpiar`),n=document.getElementById(`resultado`);e?.addEventListener(`click`,async()=>{let r=document.getElementById(`estado-inicial`),i=document.getElementById(`estado-objetivo`);if(!r.value||!i.value){alert(`Por favor, ingresa ambos estados.`);return}let a=r.value.split(`,`).map(e=>parseInt(e.trim())),o=i.value.split(`,`).map(e=>parseInt(e.trim()));e.disabled=!0,e.textContent=`Resolviendo...`,t.disabled=!0;try{let e=await fetch(`https://puzzle-api-bvz1.onrender.com/api/buscar`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({estado_inicial:a,solucion:o})}),t=await e.json();if(e.ok){let e=t.ruta.map(e=>`[${e.join(`, `)}]`).join(` → `);n.innerHTML=`
        <h2 class="text-2xl font-bold mb-4 text-green-500">Solución Encontrada (${t.ruta.length} estados):</h2>
        <div class="bg-gray-900 p-4 rounded-lg border border-gray-700 overflow-x-auto">
          <p class="font-mono text-sm text-blue-300 whitespace-nowrap">
            ${e}
          </p>
        </div>
      `,n.innerHTML=`
        <h2 class="text-2xl font-bold mb-4 text-green-500 flex justify-between">
          <span>Solución Encontrada</span>
        </h2>
        <ul class="bg-gray-900 rounded-xl border border-gray-700 max-h-96 overflow-y-auto custom-scrollbar">
          ${t.ruta.map(e=>`
          <li class="flex items-center space-x-4 p-2 border-b border-gray-700 last:border-0">
            <span class="font-mono text-gray-200 bg-gray-800 px-3 py-1 rounded shadow-inner">
              [ ${e.join(`, `)} ]
            </span>
          </li>
        `).join(``)}
        </ul>
      `}else n.innerHTML=`
        <h2 class="text-2xl font-bold mb-4 text-red-500">Error:</h2>
        <p class="text-lg">${t.error||`No se encontró solución.`}</p>
      `}catch(e){n.innerHTML=`
      <h2 class="text-2xl font-bold mb-4 text-red-500">Error:</h2>
      <p class="text-lg">${e.message}</p>
    `}finally{e.disabled=!1,e.textContent=`Resolver`,t.disabled=!1}}),t?.addEventListener(`click`,async()=>{let e=document.getElementById(`estado-inicial`),t=document.getElementById(`estado-objetivo`);e.value=``,t.value=``,n.innerHTML=``});