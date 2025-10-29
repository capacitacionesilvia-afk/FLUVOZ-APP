import React from 'react';
import { EvaluationRecord, LevelId } from '../types';
import { LEVELS, BENCHMARKS } from '../constants';

interface PrintableReportProps {
  records: EvaluationRecord[];
  professionalName: string;
}

const PrintableReport: React.FC<PrintableReportProps> = ({ records, professionalName }) => {
  const getLevelLabel = (levelId: LevelId) => LEVELS.find(l => l.id === levelId)?.label || levelId;

  return (
    <div className="bg-white p-8 font-['PT_Sans'] text-gray-900" style={{ width: '21cm', minHeight: '29.7cm' }}>
      <header className="text-center border-b-2 border-gray-300 pb-4 mb-6">
        <h1 className="text-4xl font-bold text-[#64B5F6] font-['Playfair_Display']">FLUVOZ</h1>
        <h2 className="text-2xl font-semibold text-gray-700 mt-2">Informe de Resumen de Evaluaciones</h2>
        {professionalName && <p className="text-lg text-gray-600 mt-2">Profesional: {professionalName}</p>}
      </header>

      <main>
        <table className="w-full text-sm" style={{ borderCollapse: 'collapse', tableLayout: 'fixed' }}>
          <thead>
            <tr className="border-b-2 border-gray-400">
              <th className="text-left p-2 font-bold w-[12%]">Fecha</th>
              <th className="text-left p-2 font-bold w-[15%]">Lector</th>
              <th className="text-center p-2 font-bold w-[8%]">PPM</th>
              <th className="text-center p-2 font-bold w-[10%]">Media (Ref)</th>
              <th className="text-center p-2 font-bold w-[10%]">Rango (Ref)</th>
              <th className="text-center p-2 font-bold w-[10%]">Precisión</th>
              <th className="text-left p-2 font-bold w-[35%]">Resumen del Informe (IA)</th>
            </tr>
          </thead>
          <tbody>
            {records.map(record => {
               const benchmark = BENCHMARKS.enVozAlta[record.levelId];
               const media = benchmark ? benchmark.media.toFixed(0) : '-';
               const rango = benchmark?.rango ? `${benchmark.rango[0]}-${benchmark.rango[1]}` : '-';

              return (
                <tr key={record.id} className="border-b border-gray-200">
                  <td className="p-2 align-top whitespace-nowrap">{new Date(record.timestamp).toLocaleDateString()}</td>
                  <td className="p-2 align-top font-semibold truncate">{record.result.studentName}</td>
                  <td className="p-2 align-top text-center font-bold">{record.result.wpm.toFixed(0)}</td>
                  <td className="p-2 align-top text-center text-gray-600">{media}</td>
                  <td className="p-2 align-top text-center text-gray-600">{rango}</td>
                  <td className="p-2 align-top text-center">{record.result.accuracy.toFixed(1)}%</td>
                  <td className="p-2 align-top text-xs italic">{record.result.qualitativeAnalysis}</td>
                </tr>
              );
            })}
             {records.length === 0 && (
                <tr>
                    <td colSpan={7} className="text-center p-8 text-gray-500">No hay evaluaciones para mostrar.</td>
                </tr>
            )}
          </tbody>
        </table>
        <div className='mt-4 text-xs text-gray-500'>
            <p><strong>PPM:</strong> Palabras Por Minuto del lector. <strong>Media (Ref):</strong> PPM promedio para el rango de edad. <strong>Rango (Ref):</strong> Rango de PPM esperado para la edad.</p>
        </div>
      </main>

      <footer className="text-center text-xs text-gray-400 mt-8 pt-4 border-t">
        Informe generado con FLUVOZ
      </footer>
    </div>
  );
};

export default PrintableReport;
