function copiarPix() {

var chave = document.getElementById("pix-chave").innerText;

navigator.clipboard.writeText(chave);

document.getElementById("mensagem").innerText = "✅ Chave Pix copiada!";
}