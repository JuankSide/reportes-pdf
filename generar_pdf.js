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
    pageSize: 'A4',
    pageMargins: [45, 45, 45, 45],

    content: [
      { text: 'Informe de tipo Filosofico', style: 'category' },
      { text: 'El ser y su tracendencia Hipotética', style: 'title' },
      { canvas: [
        { type: 'line', x1: 0, y1: 0, x2: 505, y2: 0, lineWidth: 2, lineColor: '#053263' }
      ] },

      { text: ' ', margin: [0, 4] },
    
      // Esta parte es la introducción del informe, que explica el tema y el enfoque del análisis.
      {
        text: 'La indagación sobre el ser y su trascendencia constituye uno de los ejes más profundos de la filosofía. La mente humana ha intentado constantemente comprender si la existencia está circunscrita únicamente al margen biológico y temporal, o si posee una capacidad inherente para proyectarse hacia una realidad superior. Este informe analiza tres puntos clave sobre esta trascendencia desde una perspectiva hipotética.',
        style: 'intro'
      },

      {text:'Puntos claves del analisis', style: 'sectionHeader'},

      // Primer cuadro de texto 
      {
        style: 'pointBox',
        table: {
          widths: ['*'],
          body: [[
            {
              fillColor: '#F7FAFC',
              stack: [
                { text: '1. La Conciencia como Dimensión Metafísica', style: 'pointTitle' },
                { text: 'Mientras la estructura orgánica está sujeta al deterioro inevitable del tiempo, la conciencia manifiesta la capacidad de concebir nociones abstractas como el infinito y la eternidad. La hipótesis ontológica plantea que la experiencia consciente no es un simple subproducto biológico, sino un fenómeno capaz de desligarse de sus límites materiales inmediatos.', style: 'pointText' }
                ]
            }
          ]]
        },
        layout: {
          hLineWidth: () => 1,
          vLineWidth: () => 1,
          hLineColor: () => '#E2E8F0',
          vLineColor: () => '#E2E8F0'
        }
      },

      // Segundo cuadro de texto
      {
        style: 'pointBox',
        table: {
          widths: ['*'],
          body: [[
            {
              fillColor: '#F7FAFC',
              stack: [
                { text: '2. Trascendencia a través de la Memoria e Información', style: 'pointTitle' },
                { text: 'El ser se prolonga en el espacio-tiempo mediante la huella que deja en la realidad colectiva. A través del lenguaje, el arte y la transferencia de conocimiento, la esencia individual trasciende. En este ámbito hipotético, trascender no exige dimensiones místicas, sino lograr que el impacto de la existencia perdure en la posteridad.', style: 'pointText' }
              ]
            }
          ]]
        },
        layout: {
          hLineWidth: () => 1,
          vLineWidth: () => 1,
          hLineColor: () => '#E2E8F0',
          vLineColor: () => '#E2E8F0'
        }
      },

      // Tercer cuadro de texto
      {
        style: 'pointBox',
        table: {
          widths: ['*'],
          body: [[
            {
              fillColor: '#F7FAFC',
              stack: [
                { text: '3. Proyección hacia Realidades Abstractas y lo Potencial', style: 'pointTitle' },
                { text: 'Se contempla la facultad del ser para dialogar con lo inobservable. La capacidad de formular hipótesis sobre el universo y cuestionar la propia existencia sitúa al individuo en una búsqueda constante. El ser no solo habita lo concreto, sino que trasciende al interactuar activamente con las infinitas posibilidades del saber.', style: 'pointText' }
              ]
            }
          ]]
        },
        layout: {
          hLineWidth: () => 1,
          vLineWidth: () => 1,
          hLineColor: () => '#E2E8F0',
          vLineColor: () => '#E2E8F0'
        }
      },

      // Conclusión
      { text: 'SÍNTESIS Y CONCLUSIÓN', style: 'sectionHeader' },
      {
        text: 'En conclusión, la trascendencia hipotética del ser nos invita a comprender la existencia no como un hecho aislado, sino como un proceso dinámico y expansivo. La interacción entre la conciencia profunda, el legado informativo y la búsqueda de lo abstracto reafirma que la naturaleza humana posee una orientación permanente hacia aquello que trasciende su propia finitud.',
        style: 'bodyText'
      },

      // Pie del documento cuadro final
      { text: ' ', margin: [0, 5] },
      {
        table: {
          widths: ['*'],
          body: [[
            {
              fillColor: '#2B6CB0',
              text: 'Documento generado automáticamente • Análisis • Node.js + pdfmake',
              color: '#FFFFFF',
              alignment: 'center',
              fontSize: 9,
              bold: true
            }
          ]]
        },
        layout: 'noBorders'
      }
    ],

    // Definición de estilos tipográficos y espacios
    styles: {
      category: { fontSize: 9, bold: true, color: '#4A5568', characterSpacing: 1.2 },
      title: { fontSize: 21, bold: true, color: '#1A365D', margin: [0, 2, 0, 8] },
      intro: { fontSize: 10, lineHeight: 1.35, color: '#2D3748', margin: [0, 0, 0, 10] },
      sectionHeader: { fontSize: 11, bold: true, color: '#2B6CB0', characterSpacing: 0.8, margin: [0, 6, 0, 6] },
      pointBox: { margin: [0, 0, 0, 8] },
      pointTitle: { fontSize: 10.5, bold: true, color: '#1A365D', margin: [0, 0, 0, 3] },
      pointText: { fontSize: 9.5, color: '#4A5568', lineHeight: 1.35 },
      bodyText: { fontSize: 10, color: '#2D3748', lineHeight: 1.35 }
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