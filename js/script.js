// calcula e confere os dados
const form = document.getElementById("form-aumento")
const erro = document.getElementById("erro")
const resultado = document.getElementById("resultado")

form.addEventListener("submit", function (evento) {
    evento.preventDefault()
    erro.hidden = true
    resultado.hidden = true

    try {
        const focal = Number(document.getElementById("focal").value)
        const ocular = Number(document.getElementById("ocular").value)
        const barlow = Number(document.getElementById("barlow").value)

        if (!Number.isFinite(focal) || !Number.isFinite(ocular) || !Number.isFinite(barlow)) {
            throw new Error("Digite apenas números.")
        }

        if (!focal || !ocular || !barlow) {
            throw new Error("Preencha todos os campos.")
        }

        if (focal < 200 || focal > 3000) {
            throw new Error("A focal deve ficar entre 200 e 3000 mm.")
        }

        if (ocular < 4 || ocular > 50) {
            throw new Error("A ocular deve ficar entre 4 e 50 mm.")
        }

        if (barlow < 1 || barlow > 3) {
            throw new Error("A Barlow deve ficar entre 1 e 3.")
        }

        const aumento = focal / ocular * barlow

        // mostra o resultado
        document.getElementById("aumento").textContent = Math.round(aumento) + "x"
        resultado.hidden = false
    } catch (falha) {
        erro.textContent = falha.message
        erro.hidden = false
    }
})
