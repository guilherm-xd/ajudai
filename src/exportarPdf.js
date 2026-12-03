import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";

export function gerarRelatorioPdf({
  nomeArquivo,
  titulo,
  informacoes,
  resumo,
  cabecalhos,
  linhas,
  orientacao,
}) {
  const documento = new jsPDF({
    orientation: orientacao,
    unit: "pt",
    format: "a4",
  });
  const larguraPagina = documento.internal.pageSize.getWidth();
  const margem = 40;

  documento.setFont("helvetica", "bold");
  documento.setFontSize(22);
  documento.text("ajuda", margem, 50);
  const larguraAjuda = documento.getTextWidth("ajuda");
  documento.setTextColor(47, 107, 255);
  documento.text("i", margem + larguraAjuda, 50);

  documento.setTextColor(20, 20, 20);
  documento.setFontSize(16);
  documento.text(titulo, margem, 82);

  documento.setFont("helvetica", "normal");
  documento.setFontSize(10);
  documento.setTextColor(90, 90, 90);
  informacoes.forEach((linha, indice) =>
    documento.text(linha, margem, 102 + indice * 14),
  );

  let posicaoY = 102 + informacoes.length * 14 + 10;
  if (resumo.length > 0) {
    const larguraCartao =
      (larguraPagina - margem * 2 - (resumo.length - 1) * 10) / resumo.length;
    resumo.forEach((item, indice) => {
      const posicaoX = margem + indice * (larguraCartao + 10);
      documento.setFillColor(243, 245, 249);
      documento.roundedRect(posicaoX, posicaoY, larguraCartao, 48, 8, 8, "F");
      documento.setFontSize(9);
      documento.setTextColor(90, 90, 90);
      documento.text(item.rotulo, posicaoX + 10, posicaoY + 18);
      documento.setFont("helvetica", "bold");
      documento.setFontSize(15);
      documento.setTextColor(20, 20, 20);
      documento.text(String(item.valor), posicaoX + 10, posicaoY + 38);
      documento.setFont("helvetica", "normal");
    });
    posicaoY += 64;
  }

  autoTable(documento, {
    head: [cabecalhos],
    body: linhas,
    startY: posicaoY,
    margin: { left: margem, right: margem },
    styles: { fontSize: 9, cellPadding: 6 },
    headStyles: { fillColor: [10, 132, 255] },
    alternateRowStyles: { fillColor: [247, 248, 250] },
    didDrawPage: () => {
      const altura = documento.internal.pageSize.getHeight();
      documento.setFontSize(8);
      documento.setTextColor(140, 140, 140);
      documento.text(
        `Página ${documento.getNumberOfPages()}`,
        larguraPagina - margem,
        altura - 20,
        { align: "right" },
      );
    },
  });

  documento.save(nomeArquivo);
}
