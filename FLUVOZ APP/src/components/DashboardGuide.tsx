import React, { useState } from 'react';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import Button from './ui/Button';
import Icon from './ui/Icon';

const GuideStep: React.FC<{ step: number; title: string; children: React.ReactNode; isLast?: boolean }> = ({ step, title, children, isLast = false }) => (
    <div className="flex gap-6">
        <div className="flex flex-col items-center">
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#64B5F6] text-white font-bold text-xl shrink-0">
                {step}
            </div>
            {!isLast && <div className="w-px h-full bg-gray-300 mt-2"></div>}
        </div>
        <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">{title}</h3>
            <div className="text-gray-600 leading-relaxed space-y-2">
                {children}
            </div>
        </div>
    </div>
);

// Reusable component for the guide steps to avoid duplication
const GuideContent: React.FC = () => (
    <div className="prose prose-lg max-w-none">
        <GuideStep step={1} title="Iniciar una Evaluación">
            <p>Desde la página principal, el primer paso es preparar la evaluación:</p>
            <ul className="list-disc pl-6">
                <li><strong>Nombre del Lector:</strong> Introduce un nombre, alias o cualquier identificador para el lector.</li>
                <li><strong>Rango de Edad:</strong> Selecciona el nivel educativo o la edad que corresponda. Esto ajustará la dificultad de los textos.</li>
                <li><strong>Seleccionar Texto:</strong> Elige uno de los textos disponibles para ese nivel. Puedes leer un fragmento para decidir cuál es el más adecuado.</li>
            </ul>
        </GuideStep>

        <GuideStep step={2} title="Realizar la Grabación">
            <p>Una vez seleccionado el texto, pasarás a la pantalla de lectura:</p>
            <ul className="list-disc pl-6">
                <li>El lector debe prepararse para leer el texto en voz alta.</li>
                <li>Haz clic en <strong>"Comenzar Grabación"</strong>. Se pedirá permiso para usar el micrófono.</li>
                <li>Mientras se graba, un cronómetro mostrará el tiempo transcurrido.</li>
                <li>Cuando el lector termine, haz clic en <strong>"Finalizar y Analizar"</strong>.</li>
            </ul>
        </GuideStep>

        <GuideStep step={3} title="Analizar los Resultados">
            <p>La IA analizará la grabación y te presentará un informe detallado con:</p>
             <ul className="list-disc pl-6">
                <li><strong>Velocidad (PPM):</strong> Palabras Por Minuto leídas.</li>
                <li><strong>Precisión:</strong> Porcentaje de palabras leídas correctamente.</li>
                <li><strong>Tiempo de Lectura:</strong> Duración total de la grabación.</li>
                <li><strong>Análisis Cualitativo (IA):</strong> Un breve resumen generado por IA sobre el rendimiento general.</li>
                <li>Puedes descargar este informe individual en PDF con el botón <strong>"Descargar Informe"</strong>.</li>
            </ul>
        </GuideStep>

        <GuideStep step={4} title="Explorar el Panel Profesional" isLast={true}>
            <p>El panel es tu centro de control para gestionar todas las evaluaciones:</p>
            <ul className="list-disc pl-6 space-y-2">
                <li><strong>Resumen:</strong> Visualiza las últimas 5 evaluaciones y el total de registros. Desde aquí puedes generar y descargar un <strong>informe PDF con las últimas 15 evaluaciones</strong>.</li>
                <li><strong>Referencias:</strong> Consulta tablas con los baremos de velocidad lectora (PPM) para diferentes edades, tanto en lectura en voz alta como silenciosa.</li>
            </ul>
        </GuideStep>
    </div>
);

const DashboardGuide: React.FC = () => {
    const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

    const handleDownloadGuide = () => {
        const guideElement = document.getElementById('printable-guide');
        if (guideElement) {
            setIsGeneratingPdf(true);
            html2canvas(guideElement, { scale: 2, backgroundColor: '#ffffff' }).then(canvas => {
                const imgData = canvas.toDataURL('image/png');
                const pdf = new jsPDF('p', 'mm', 'a4');
                
                const imgWidth = pdf.internal.pageSize.getWidth();
                const pageHeight = pdf.internal.pageSize.getHeight();
                const imgHeight = canvas.height * imgWidth / canvas.width;
                let heightLeft = imgHeight;
                let position = 0;

                pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
                heightLeft -= pageHeight;

                while (heightLeft > 0) {
                    position = heightLeft - imgHeight;
                    pdf.addPage();
                    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
                    heightLeft -= pageHeight;
                }
                
                pdf.save(`guia_uso_fluvoz.pdf`);
                setIsGeneratingPdf(false);
            }).catch(err => {
                console.error("Error generating PDF:", err);
                setIsGeneratingPdf(false);
            });
        }
    };

  return (
    <div>
      <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
        <h1 className="text-4xl font-bold text-gray-800">Guía de Uso</h1>
        <Button onClick={handleDownloadGuide} disabled={isGeneratingPdf}>
            {isGeneratingPdf ? 'Generando...' : (
                <>
                    <Icon name="download" className="w-5 h-5 mr-2" />
                    Descargar Guía en PDF
                </>
            )}
        </Button>
      </div>

      {/* Visible guide */}
      <div className="bg-white p-8 rounded-lg shadow-sm">
        <GuideContent />
      </div>
      
      {/* Hidden container for PDF generation */}
      <div className="absolute -left-[9999px] top-auto" aria-hidden="true">
        <div id="printable-guide" className="bg-white p-8 font-['PT_Sans']" style={{ width: '21cm' }}>
            <header className="text-center mb-10">
                <h1 className="text-4xl font-['Playfair_Display'] font-bold text-[#64B5F6]">GUÍA DE USO FLUVOZ</h1>
            </header>
            <main>
                <GuideContent />
            </main>
            <footer className="text-center text-xs text-gray-500 mt-12 pt-6 border-t">
                <p className="mb-6">Hecho con ❤️ por @psp.silviaojeda y un Asistente I.A.</p>
                <p>Las referencias escolares están tomadas de Ripoll, J. C., Tapia, M. M., y Aguado, G. (2020). Velocidad lectora en alumnado hispanohablante: un meta-análisis. Revista de Psicodidáctica, 25(2), 158-165.</p>
                <p className="mt-2">Las referencias de adultos, de Brisbaert, M. (2019). How many words do we read per minute? A review and meta-analysis of reading rate. Journal of Memory and Language, 109, 104047.</p>
            </footer>
        </div>
      </div>
    </div>
  );
};

export default DashboardGuide;