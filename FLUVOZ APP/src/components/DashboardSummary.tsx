import React, { useState, useEffect } from 'react';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { Card, CardHeader, CardTitle, CardContent } from './ui/Card';
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from './ui/Table';
import { EvaluationRecord, LevelId } from '../types';
import { LEVELS } from '../constants';
import Button from './ui/Button';
import Icon from './ui/Icon';
import PrintableReport from './PrintableReport';

const DashboardSummary: React.FC = () => {
  const [records, setRecords] = useState<EvaluationRecord[]>([]);
  const [professionalName, setProfessionalName] = useState('');
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  useEffect(() => {
    const storedRecords = localStorage.getItem('fluvoz-evaluations');
    if (storedRecords) {
      setRecords(JSON.parse(storedRecords));
    }
    const savedName = localStorage.getItem('fluvoz-professional-name') || '';
    setProfessionalName(savedName);
  }, []);

  const getLevelLabel = (levelId: LevelId) => {
    return LEVELS.find(l => l.id === levelId)?.label || levelId;
  };

  const handleGenerateReport = () => {
    const reportElement = document.getElementById('printable-report');
    if (reportElement) {
        setIsGeneratingPdf(true);
        html2canvas(reportElement, { scale: 2, useCORS: true }).then(canvas => {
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
            
            pdf.save(`informe_resumen_fluvoz.pdf`);
            setIsGeneratingPdf(false);
        }).catch(err => {
            console.error("Error generating PDF:", err);
            alert("Hubo un error al generar el PDF.");
            setIsGeneratingPdf(false);
        });
    }
  };

  const recentRecords = records.slice(0, 5);
  const reportRecords = records.slice(0, 15);

  return (
    <div>
      <h1 className="text-4xl font-bold text-gray-800 mb-6">Resumen</h1>

      <div className="grid grid-cols-1 gap-6 mb-8">
        <Card>
          <CardHeader>
            <CardTitle>Total de Evaluaciones</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-5xl font-bold text-gray-800">{records.length}</p>
            <p className="text-gray-500">registradas en este dispositivo</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-wrap justify-between items-center gap-4">
          <CardTitle>Evaluaciones Recientes</CardTitle>
           <Button onClick={handleGenerateReport} disabled={isGeneratingPdf || records.length === 0}>
                {isGeneratingPdf ? 'Generando...' : (
                    <>
                        <Icon name="download" className="w-5 h-5 mr-2" />
                        Generar Informe PDF
                    </>
                )}
            </Button>
        </CardHeader>
        <CardContent>
          {recentRecords.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Fecha</TableHead>
                  <TableHead>Lector</TableHead>
                  <TableHead>Nivel</TableHead>
                  <TableHead className="text-right">PPM</TableHead>
                  <TableHead className="text-right">Precisión</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentRecords.map(record => (
                  <TableRow key={record.id}>
                    <TableCell>{new Date(record.timestamp).toLocaleDateString()}</TableCell>
                    <TableCell className="font-medium">{record.result.studentName}</TableCell>
                    <TableCell>{getLevelLabel(record.levelId)}</TableCell>
                    <TableCell className="text-right font-semibold">{record.result.wpm.toFixed(0)}</TableCell>
                    <TableCell className="text-right">{record.result.accuracy.toFixed(1)}%</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <p className="text-gray-600 text-center py-8">
              No hay evaluaciones guardadas todavía. Realiza una nueva evaluación para ver los resultados aquí.
            </p>
          )}
        </CardContent>
      </Card>
      
      <div className="absolute -left-[9999px] top-auto" aria-hidden="true">
        <div id="printable-report">
            <PrintableReport records={reportRecords} professionalName={professionalName} />
        </div>
      </div>
    </div>
  );
};

export default DashboardSummary;
