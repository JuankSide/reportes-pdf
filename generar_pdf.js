const express = require('express');
const fs = require('fs');

// 1. Cargar pdfmake 
const pdfmake = require('pdfmake/build/pdfmake.js');
const pdfFonts = require('pdfmake/build/vfs_fonts.js');

// 2. Servidor Express
const app = express();
const puerto = 3000;

// fuentes
pdfmake.vfs = pdfFonts.pdfMake ? pdfFonts.pdfMake.vfs : pdfFonts.vfs;

// 3. Crear el endpoint / ruta web para generar y descargar/ver el PDF
app.get('/generar-pdf', (req, res) => {

  // Definición 
  const docDefinition = {
    content: [
      { text: 'Informe Filosófico', fontSize: 10 },
      { text: 'El ser y su trascendencia Hipotética', fontSize: 16, bold: true, margin: [0, 5, 0, 15] },

      { text: 'La indagación sobre el ser y su trascendencia constituye uno de los ejes más profundos de la filosofía. La mente humana ha intentado constantemente comprender si la existencia está circunscrita únicamente al margen biológico y temporal.\n\n' },

      { text: 'PUNTOS CLAVE DEL ANÁLISIS', fontSize: 12, bold: true, margin: [0, 5, 0, 5] },

      { text: '1. La Conciencia como Dimensión Metafísica', bold: true },
      { text: 'Mientras la estructura orgánica está sujeta al deterioro del tiempo, la conciencia manifiesta la capacidad de concebir nociones abstractas como el infinito.\n\n' },

      { text: '2. Trascendencia a través de la Memoria e Información', bold: true },
      { text: 'El ser se prolonga en el tiempo mediante la huella que deja en la sociedad a través del lenguaje, el arte y el conocimiento.\n\n' },

      { text: '3. Proyección hacia Realidades Abstractas y lo Potencial', bold: true },
      { text: 'La capacidad de formular hipótesis sobre el universo y cuestionar la propia existencia sitúa al individuo en una búsqueda constante.\n\n' },

      // Prueba para agregar un nuevo punto
      { text: '4. Dimensión Ética y Responsabilidad Existencial', bold: true },
      { text: 'La trascendencia no solo implica la persistencia de la memoria, sino la responsabilidad sobre el impacto moral y social de nuestras acciones en las futuras generaciones.\n\n' },

      { text: 'CONCLUSIÓN', fontSize: 12, bold: true, margin: [0, 5, 0, 5] },
      { text: 'En conclusión, la trascendencia hipotética del ser nos invita a comprender la existencia no como un hecho aislado, sino como un proceso dinámico.' }
    ]
  };
  // Crea el documento PDF
  const pdfDoc = pdfmake.createPdf(docDefinition);

  // Convertir a Buffer (datos binarios) y enviarlo como respuesta al navegador
  pdfDoc.getBuffer().then((buffer) => {
    // Guardar una copia local en disco
    fs.writeFileSync('mi_primer_reporte.pdf', buffer);

    // Indicar al navegador que la respuesta es un archivo PDF
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'inline; filename="mi_primer_reporte.pdf"');
    
    // Enviar el archivo
    res.send(buffer);
  }).catch((error) => {
    res.status(500).send('Error generando el PDF');
  });

});

// 4. Iniciar el servidor
app.listen(puerto, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${puerto}/generar-pdf`);
});