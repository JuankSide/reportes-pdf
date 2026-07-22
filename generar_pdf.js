const fs = require('fs');

console.log('⏳ Generando PDF, por favor espera...');

try {
  // 1. Cargar pdfmake y el paquete de fuentes virtuales
  const pdfmake = require('pdfmake/build/pdfmake.js');
  const pdfFonts = require('pdfmake/build/vfs_fonts.js');

  // 2. Conectar el sistema de archivos de fuentes (VFS)
  pdfmake.vfs = pdfFonts.pdfMake ? pdfFonts.pdfMake.vfs : pdfFonts.vfs;

  // 3. Vincular la fuente 'Roboto' con los archivos del VFS
  pdfmake.fonts = {
    Roboto: {
      normal: 'Roboto-Regular.ttf',
      bold: 'Roboto-Medium.ttf',
      italics: 'Roboto-Italic.ttf',
      bolditalics: 'Roboto-MediumItalic.ttf'
    }
  };

  // 4. Definir la estructura del PDF
  const docDefinition = {
    content: [
      { text: '¡Mi Primer Reporte en PDF!', style: 'header' },
      'Este es un documento generado utilizando Node.js y la librería pdfmake.',
      { text: 'Puntos clave del proyecto:', margin: [0, 15, 0, 5], bold: true },
      {
        ul: [
          'Fácil de usar con estructuras en JavaScript.',
          'Soporta estilos, tablas e imágenes.',
          'Generación rápida y dinámica.'
        ]
      }
    ],
    styles: {
      header: {
        fontSize: 22,
        bold: true,
        color: '#0056b3',
        margin: [0, 0, 0, 15]
      }
    }
  };

  // 5. Generar el PDF y guardarlo en el disco
  const pdfDoc = pdfmake.createPdf(docDefinition);

  pdfDoc.getBuffer().then((buffer) => {
    fs.writeFileSync('mi_primer_reporte.pdf', buffer);
    console.log('✅ ¡PDF generado con éxito como "mi_primer_reporte.pdf"!');
  }).catch((err) => {
    console.error('❌ Error al procesar el archivo:', err);
  });

} catch (error) {
  console.error('❌ Error en el script:', error.message);
}