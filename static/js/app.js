document.addEventListener("DOMContentLoaded", () => {
  const crearBtn = document.getElementById("crearPersonaje")
  const tipoSelect = document.getElementById("tipoPersonaje")
  const resultado = document.getElementById("resultado")
  const bootstrap = window.bootstrap
  const Modal = bootstrap.Modal
  const loadingModal = new Modal(document.getElementById("loadingModal"))

  // Mapeo de emojis para cada tipo de personaje
  const emojisPersonajes = {
    elfos: "🧝‍♂️",
    enanos: "🧙‍♂️",
    humanos: "👤",
    orcos: "👹",
  }

  // Mapeo de emojis para componentes
  const emojisComponentes = {
    cuerpo: "🧍",
    montura: "🐎",
    armadura: "🛡️",
    arma: "⚔️",
  }

  crearBtn.addEventListener("click", () => {
    const tipo = tipoSelect.value
    const componentesSeleccionados = []

    // Obtener componentes seleccionados
    document.querySelectorAll('input[type="checkbox"]:checked').forEach((checkbox) => {
      componentesSeleccionados.push(checkbox.value)
    })

    if (!tipo) {
      mostrarError("Por favor selecciona un tipo de personaje")
      return
    }

    if (componentesSeleccionados.length === 0) {
      mostrarError("Por favor selecciona al menos un componente")
      return
    }

    loadingModal.show()

    // Enviar petición al servidor
    fetch("/crear_personaje", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        tipo: tipo,
        componentes: componentesSeleccionados,
      }),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }
        return response.json()
      })
      .then((data) => {
        cerrarModal()

        if (data.error) {
          mostrarError(data.error)
        } else {
          mostrarPersonaje(data)
        }
      })
      .catch((error) => {
        console.error("Error:", error)
        cerrarModal()
        mostrarError("Error al crear el personaje. Revisa la consola para más detalles.")
      })
  })

  function cerrarModal() {
    try {
      loadingModal.hide()
    } catch (e) {
      console.error("Error cerrando modal:", e)
    }

    // Método manual para asegurar que el modal se cierre
    const modalElement = document.getElementById("loadingModal")
    modalElement.classList.remove("show")
    modalElement.style.display = "none"
    modalElement.setAttribute("aria-hidden", "true")
    modalElement.removeAttribute("aria-modal")

    // Limpiar el body
    document.body.classList.remove("modal-open")
    document.body.style.overflow = ""
    document.body.style.paddingRight = ""

    // Remover todos los backdrops
    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.remove()
    })
  }

  function mostrarPersonaje(data) {
    const tipoCapitalizado = data.tipo.charAt(0).toUpperCase() + data.tipo.slice(1)
    const emojiTipo = emojisPersonajes[data.tipo] || "🎭"

    let html = `
            <div class="fade-in">
                <div class="tipo-badge badge bg-primary mb-3">
                    ${emojiTipo} ${tipoCapitalizado}
                </div>
                
                <div class="componente-container">
        `

    // Mostrar componentes
    Object.keys(data.componentes).forEach((componente) => {
      const emojiComponente = emojisComponentes[componente] || "❓"
      const nombreComponente = componente.charAt(0).toUpperCase() + componente.slice(1)

      const imagenSrc = data.imagenes[componente]
      const imagenHtml = imagenSrc
        ? `<img src="${imagenSrc}" alt="${nombreComponente}" class="component-image" style="width: 80px; height: 80px; object-fit: cover; border-radius: 8px;">`
        : `<div class="placeholder-img">${emojiComponente}</div>`

      html += `
                <div class="componente-item">
                    ${imagenHtml}
                    <h6>${nombreComponente}</h6>
                    <small class="text-muted">${data.componentes[componente]}</small>
                </div>
            `
    })

    html += `
                </div>
                
                <div class="acciones-list">
                    <h6 class="text-primary mb-3">🎬 Acciones del Personaje:</h6>
                    <ul class="list-unstyled mb-0">
        `

    data.acciones.forEach((accion) => {
      html += `<li class="mb-2">✨ ${accion}</li>`
    })

    html += `
                    </ul>
                </div>
                
                <div class="mt-3">
                    <small class="text-muted">
                        💡 ${Object.values(data.imagenes).some((img) => img) ? "Imágenes cargadas desde static/img/" : "Agrega imágenes en static/img/ para verlas aquí"}
                    </small>
                </div>
            </div>
        `

    resultado.innerHTML = html
  }

  function mostrarError(mensaje) {
    resultado.innerHTML = `
            <div class="alert alert-danger error-alert fade-in" role="alert">
                <strong>❌ Error:</strong> ${mensaje}
            </div>
        `
  }
})
