import { estimate, euro, type Config } from './quote';

// Single A4 sheet, standard PDF fonts and a one-byte WinAnsi stream.
export function download(config: Config) {
  const { material, surface, items, total } = estimate(config);
  const encode = (s: string) =>
    Array.from(s.replace(/€/g, '\x80'), (c) => c.charCodeAt(0).toString(16).padStart(2, '0')).join('');
  const text = (x: number, y: number, size: number, s: string, bold = false) =>
    'BT /' + (bold ? 'B' : 'R') + ' ' + size + ' Tf ' + x + ' ' + y + ' Td <' + encode(s) + '> Tj ET\n';
  let content = '0.63 0.24 0.15 rg 48 776 32 13 re f\n';
  content += text(48, 738, 28, 'Quadro', true) + text(429, 745, 11, 'DEMO / 01', true);
  content += '0.2 0.16 0.14 rg\n';
  content += text(48, 665, 25, 'Preventivo su misura', true);
  content += text(48, 625, 17, 'Piano in ' + material.name.toLowerCase(), true);
  content += text(48, 597, 13, config.length + ' × ' + config.width + ' cm · spessore 30 mm');
  content += text(48, 574, 13, 'Quantità ' + config.qty + ' · superficie totale ' + surface);
  content += '0.95 0.93 0.90 rg 48 498 499 34 re f 0.2 0.16 0.14 rg\n';
  content +=
    text(58, 511, 11, 'Descrizione', true) +
    text(261, 511, 11, 'Prezzo unitario', true) +
    text(432, 511, 11, 'Importo', true);
  const unit = [material.price + ' €/m²', '15 €/pz', ...(config.oil ? ['18 €/m²'] : []), '12 €/pz'];
  items.forEach(([label, cents], i) => {
    const y = 466 - i * 42;
    content += text(58, y, 12, label) + text(261, y, 12, unit[i]) + text(432, y, 12, euro(cents));
    content += '0.85 0.82 0.79 RG 48 ' + (y - 14) + ' m 547 ' + (y - 14) + ' l S\n';
  });
  content += '0.63 0.24 0.15 rg\n';
  content += text(58, 268, 16, 'Totale IVA esclusa', true) + text(410, 268, 16, euro(total), true);
  content += text(48, 65, 11, 'Documento dimostrativo. Prezzi di fantasia, senza valore commerciale.');
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /R 4 0 R /B 5 0 R >> >> /Contents 6 0 R >>',
    ...['Helvetica', 'Helvetica-Bold'].map(
      (name) => '<< /Type /Font /Subtype /Type1 /BaseFont /' + name + ' /Encoding /WinAnsiEncoding >>',
    ),
    '<< /Length ' + content.length + ' >>\nstream\n' + content + 'endstream',
  ];
  let pdf = '%PDF-1.4\n',
    xref = 'xref\n0 7\n0000000000 65535 f \n';
  objects.forEach((value, i) => {
    xref += String(pdf.length).padStart(10, '0') + ' 00000 n \n';
    pdf += i + 1 + ' 0 obj\n' + value + '\nendobj\n';
  });
  pdf += xref + 'trailer\n<< /Size 7 /Root 1 0 R >>\nstartxref\n' + pdf.length + '\n%%EOF\n';
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([pdf], { type: 'application/pdf' }));
  link.download = 'Quadro-' + material.name + '-' + config.length + 'x' + config.width + '.pdf';
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(link.href), 30000);
}
