// calcula o aumento
const form = document.getElementById("form-aumento")
const resultado = document.getElementById("resultado")

form.addEventListener("submit", function (evento) {
    evento.preventDefault()

    const focal = Number(document.getElementById("focal").value)
    const ocular = Number(document.getElementById("ocular").value)
    const barlow = Number(document.getElementById("barlow").value)

    const aumento = focal / ocular * barlow

    document.getElementById("aumento").textContent = Math.round(aumento) + "x"
    resultado.hidden = false
})
