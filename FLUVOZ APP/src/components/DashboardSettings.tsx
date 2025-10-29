
import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from './ui/Card';
import Button from './ui/Button';
import { EvaluationRecord } from '../types';

const DashboardSettings: React.FC = () => {
    const [professionalName, setProfessionalName] = useState('');
    const [saveStatus, setSaveStatus] = useState('');

    useEffect(() => {
        const savedName = localStorage.getItem('fluvoz-professional-name') || '';
        setProfessionalName(savedName);
    }, []);

    const handleSaveSettings = () => {
        localStorage.setItem('fluvoz-professional-name', professionalName);
        setSaveStatus('¡Ajustes guardados!');
        setTimeout(() => setSaveStatus(''), 3000);
    };

    const handleExportData = () => {
        const records: EvaluationRecord[] = JSON.parse(localStorage.getItem('fluvoz-evaluations') || '[]');
        if (records.length === 0) {
            alert('No hay datos para exportar.');
            return;
        }

        const headers = [
            'ID de Evaluación', 'Fecha', 'Nombre del Lector', 'Nivel',
            'Título del Texto', 'Palabras del Texto', 'Duración (seg)', 'PPM',
            'Precisión (%)', 'Nº Errores', 'Tipos de Errores', 'Análisis IA'
        ];

        const csvContent = [
            headers.join(','),
            ...records.map(r => [
                `"${r.id}"`,
                `"${new Date(r.timestamp).toISOString()}"`,
                `"${r.result.studentName}"`,
                `"${r.levelId}"`,
                `"${r.text.title}"`,
                r.text.wordCount,
                r.duration,
                r.result.wpm.toFixed(0),
                r.result.accuracy.toFixed(1),
                r.result.errors.length,
                `"${r.result.errors.map(e => e.type).join('; ')}"`,
                `"${r.result.qualitativeAnalysis?.replace(/"/g, '""')}"`
            ].join(','))
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', 'export_fluvoz_evaluations.csv');
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleClearData = () => {
        if (window.confirm('¿Estás seguro de que quieres borrar TODOS los datos de las evaluaciones? Esta acción no se puede deshacer.')) {
            localStorage.removeItem('fluvoz-evaluations');
            alert('Todos los datos de las evaluaciones han sido borrados.');
            window.location.reload(); // Recargar para que el resumen se actualice
        }
    };

  return (
    <div>
      <h1 className="text-4xl font-bold text-gray-800 mb-6">Ajustes</h1>
      <div className="space-y-8">
        <Card>
            <CardHeader>
            <CardTitle>Perfil Profesional</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
            <div>
                <label htmlFor="profName" className="block text-sm font-medium text-gray-700">Tu Nombre o Nombre del Centro</label>
                <input
                    type="text"
                    id="profName"
                    value={professionalName}
                    onChange={(e) => setProfessionalName(e.target.value)}
                    placeholder="Ej: Silvia Ojeda"
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#64B5F6] focus:ring-[#64B5F6] sm:text-sm"
                />
                <p className="mt-1 text-xs text-gray-500">Este nombre se usará para personalizar los informes.</p>
            </div>
            </CardContent>
            <CardFooter className="flex justify-between items-center">
                <Button onClick={handleSaveSettings}>Guardar Perfil</Button>
                {saveStatus && <p className="text-sm text-green-600">{saveStatus}</p>}
            </CardFooter>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Gestión de Datos</CardTitle>
                <p className="text-sm text-gray-500 mt-1">Los datos de las evaluaciones se guardan únicamente en tu navegador.</p>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-4 border rounded-md">
                    <div>
                        <h4 className="font-semibold">Exportar Datos</h4>
                        <p className="text-sm text-gray-600">Descarga todo tu historial de evaluaciones en un archivo CSV.</p>
                    </div>
                    <Button onClick={handleExportData} variant="secondary">Exportar</Button>
                </div>
                 <div className="flex items-center justify-between p-4 border border-red-200 bg-red-50 rounded-md">
                    <div>
                        <h4 className="font-semibold text-red-800">Borrar Todos los Datos</h4>
                        <p className="text-sm text-red-700">Elimina permanentemente todo el historial de evaluaciones de este navegador.</p>
                    </div>
                    <Button onClick={handleClearData} variant="danger">Borrar Datos</Button>
                </div>
            </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DashboardSettings;
