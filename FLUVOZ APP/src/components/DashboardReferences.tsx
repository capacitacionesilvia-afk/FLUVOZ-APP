
import React from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from './ui/Card';
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from './ui/Table';
import { BENCHMARKS } from '../constants';
import { LevelId } from '../types';

const LEVEL_ORDER: {id: LevelId, label: string}[] = [
    { id: '6-anos', label: '6 años (1º Primaria)' },
    { id: '7-anos', label: '7 años (2º Primaria)' },
    { id: '8-anos', label: '8 años (3º Primaria)' },
    { id: '9-anos', label: '9 años (4º Primaria)' },
    { id: '10-anos', label: '10 años (5º Primaria)' },
    { id: '11-anos', label: '11 años (6º Primaria)' },
    { id: '12-anos', label: '12 años (1º Secundaria)' },
    { id: '13-anos', label: '13 años (2º Secundaria)' },
    { id: '14-anos', label: '14 años (3º Secundaria)' },
    { id: '15-anos', label: '15 años (4º Secundaria)' },
    { id: '16-anos', label: '16 años (1º Bachillerato)' },
    { id: 'adultos', label: 'Adultos (+18)' }
];

const ReferencesTable: React.FC<{data: typeof BENCHMARKS.enVozAlta | typeof BENCHMARKS.silenciosa, title: string}> = ({ data, title }) => (
    <div className='w-full'>
        <h3 className="text-xl font-semibold text-center text-white bg-[#64B5F6] p-3 rounded-t-lg">{title}</h3>
        <Table className="bg-white">
            <TableHeader>
                <TableRow className="bg-blue-100">
                    <TableHead className="w-[200px] text-[#64B5F6]">CURSO</TableHead>
                    <TableHead className="text-center text-[#64B5F6]">MEDIA (PPM)</TableHead>
                    <TableHead className="text-center text-[#64B5F6]">RANGO</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {LEVEL_ORDER.map(({id, label}) => {
                    const benchmark = data[id];
                    if (!benchmark) return null;
                    return (
                    <TableRow key={id}>
                        <TableCell className="font-medium bg-cyan-300 text-cyan-900">{label}</TableCell>
                        <TableCell className="text-center">{benchmark.media}</TableCell>
                        <TableCell className="text-center">{benchmark.rango ? `${benchmark.rango[0]} - ${benchmark.rango[1]}` : '-'}</TableCell>
                    </TableRow>
                )})}
            </TableBody>
        </Table>
    </div>
);


const DashboardReferences: React.FC = () => {
  return (
    <div>
      <h1 className="text-4xl font-bold text-gray-800 mb-2">Referencias de Velocidad Lectora</h1>
      <p className="text-gray-600 mb-6">Baremos de Palabras Por Minuto (PPM) para el español.</p>
      
      <Card>
        <CardContent className="p-0">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                <ReferencesTable data={BENCHMARKS.enVozAlta} title="En Voz Alta" />
                <ReferencesTable data={BENCHMARKS.silenciosa} title="Silenciosa" />
            </div>
        </CardContent>
        <CardFooter className="text-xs text-gray-500 text-center">
            <p>Las referencias escolares están tomadas de Ripoll, J. C., Tapia, M. M., y Aguado, G. (2020). Velocidad lectora en alumnado hispanohablante: un meta-análisis. Revista de Psicodidáctica, 25(2), 158-165.</p>
            <p className="mt-2">Las referencias de adultos, de Brisbaert, M. (2019). How many words do we read per minute? A review and meta-analysis of reading rate. Journal of Memory and Language, 109, 104047.</p>
        </CardFooter>
      </Card>
    </div>
  );
};

export default DashboardReferences;
