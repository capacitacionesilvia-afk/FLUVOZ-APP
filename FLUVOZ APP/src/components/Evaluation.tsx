import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { LEVELS, BENCHMARKS } from '../constants';
import { LevelId, ReadingText, AnalysisResult, ErrorType, ReadingError, EvaluationRecord } from '../types';
import { generateQualitativeAnalysis } from '../services/geminiService';
import Select from './ui/Select';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from './ui/Card';
import Button from './ui/Button';
import Icon from './ui/Icon';

type Stage = 'selection' | 'reading' | 'analyzing' | 'results';

const Evaluation: React.FC<{ isStudentMode?: boolean }> = ({ isStudentMode = false }) => {
  const [stage, setStage] = useState<Stage>('selection');
  const [studentName, setStudentName] = useState('');
  const [selectedLevelId, setSelectedLevelId] = useState<LevelId>('6-anos');
  const [selectedText, setSelectedText] = useState<ReadingText | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);

  const [isRecording, setIsRecording] = useState(false);
  const [time, setTime] = useState(0);
  const timerRef = useRef<number | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);

  const handleStartEvaluation = (text: ReadingText) => {
    if (!studentName.trim()) {
      alert('Por favor, introduce el nombre del lector.');
      return;
    }
    setSelectedText(text);
    setStage('reading');
  };
  
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      mediaRecorderRef.current.start();
      setIsRecording(true);
      setTime(0);
      timerRef.current = window.setInterval(() => {
        setTime(prev => prev + 1);
      }, 1000);
    } catch (err) {
      console.error("Error accessing microphone:", err);
      alert("No se pudo acceder al micrófono. Por favor, verifica los permisos en tu navegador.");
    }
  };

  const saveEvaluation = (result: AnalysisResult, text: ReadingText, levelId: LevelId, duration: number) => {
    const newRecord: EvaluationRecord = {
      id: `eval-${Date.now()}`,
      timestamp: Date.now(),
      levelId,
      text,
      result,
      duration,
    };

    const existingRecords: EvaluationRecord[] = JSON.parse(localStorage.getItem('fluvoz-evaluations') || '[]');
    existingRecords.unshift(newRecord); // Add to the beginning
    localStorage.setItem('fluvoz-evaluations', JSON.stringify(existingRecords));
  };


  const stopRecordingAndAnalyze = () => {
    if (mediaRecorderRef.current) {
        mediaRecorderRef.current.stop();
        mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
    }
    setIsRecording(false);
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    setStage('analyzing');
    
    // MOCK ANALYSIS
    setTimeout(() => {
        if (!selectedText) return;
        
        const durationInMinutes = time / 60;
        const wpm = durationInMinutes > 0 ? Math.round(selectedText.wordCount / durationInMinutes) : 0;

        const mockErrors: ReadingError[] = [];
        const words = selectedText.content.split(' ');
        const errorCount = Math.floor(Math.random() * 4);
        for (let i = 0; i < errorCount; i++) {
            const randomIndex = Math.floor(Math.random() * words.length);
            const errorTypes = Object.values(ErrorType);
            const randomErrorType = errorTypes[Math.floor(Math.random() * errorTypes.length)];
            if (!mockErrors.some(e => e.index === randomIndex)) {
                 mockErrors.push({ word: words[randomIndex], index: randomIndex, type: randomErrorType });
            }
        }

        const accuracy = ((selectedText.wordCount - mockErrors.length) / selectedText.wordCount) * 100;

        const result: Omit<AnalysisResult, 'qualitativeAnalysis'> = { studentName, wpm, accuracy, errors: mockErrors };
        
        generateQualitativeAnalysis(selectedText, result).then(analysisText => {
            const finalResult = { ...result, qualitativeAnalysis: analysisText };
            setAnalysisResult(finalResult);
            saveEvaluation(finalResult, selectedText, selectedLevelId, time);
            setStage('results');
        });

    }, 2500);
  };
  
  const handleDownloadReport = () => {
    const reportElement = document.getElementById('report');
    if (reportElement) {
        html2canvas(reportElement, { scale: 2 }).then(canvas => {
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF('p', 'mm', 'a4');
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
            pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
            pdf.save(`informe-fluvoz-${studentName.replace(' ', '_')}-${selectedLevelId}.pdf`);
        });
    }
  };

  const resetState = () => {
    setStage('selection');
    setSelectedText(null);
    setAnalysisResult(null);
    setTime(0);
    setIsRecording(false);
    setStudentName('');
    setSelectedLevelId('6-anos');
  };

  const selectedLevelData = LEVELS.find(l => l.id === selectedLevelId);

  const getBenchmarkStatus = (wpm: number) => {
      const benchmark = BENCHMARKS.enVozAlta[selectedLevelId];
      if (!benchmark || !benchmark.rango) return { text: 'N/A', color: 'text-gray-500' };

      if (wpm < benchmark.rango[0]) return { text: 'Por debajo del rango', color: 'text-red-500' };
      if (wpm > benchmark.rango[1]) return { text: 'Por encima del rango', color: 'text-green-500' };
      return { text: 'Dentro del rango', color: 'text-blue-500' };
  };

  const renderTextWithErrors = (text: ReadingText, errors: ReadingError[]) => {
      const words = text.content.split(' ');
      return words.map((word, index) => {
          const error = errors.find(e => e.index === index);
          if (error) {
              return (
                  <span key={index} className="relative group">
                      <span className="bg-[#FFB74D] rounded px-1 py-0.5">{word}</span>
                      <span className="absolute bottom-full mb-2 w-max px-2 py-1 text-sm bg-gray-800 text-white rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                          {error.type}
                      </span>
                  </span>
              );
          }
          return <span key={index}>{word}</span>;
      }).reduce((acc, elem) => <>{acc} {elem}</>, <></>);
  };

  const isForYoungerKids = ['6-anos', '7-anos', '8-anos'].includes(selectedLevelId);

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-4xl mx-auto">
         <header className="text-center mb-8">
            <h1 className="text-5xl md:text-6xl font-bold text-[#64B5F6]">FLUVOZ</h1>
            <p className="text-gray-500 mt-2 text-lg">Evaluador de Fluidez Lectora con IA</p>
         </header>

         {stage === 'selection' && (
             <Card>
                 <CardHeader>
                     <CardTitle>Comenzar Evaluación</CardTitle>
                 </CardHeader>
                 <CardContent className="space-y-6">
                    <div>
                        <label htmlFor="studentName" className="block text-sm font-medium text-gray-700 mb-1">Nombre del Lector</label>
                        <input
                            type="text"
                            id="studentName"
                            value={studentName}
                            onChange={e => setStudentName(e.target.value)}
                            placeholder="Introduce un nombre o identificador"
                            className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-[#64B5F6] focus:border-[#64B5F6] sm:text-sm rounded-md shadow-sm"
                        />
                    </div>
                    <Select label="Selecciona un rango de edad" value={selectedLevelId} onChange={e => setSelectedLevelId(e.target.value as LevelId)}>
                        {LEVELS.map(level => <option key={level.id} value={level.id}>{level.label}</option>)}
                    </Select>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {selectedLevelData?.texts.map(text => (
                            <Card key={text.id} className="flex flex-col">
                                <CardHeader>
                                    <h4 className={`text-xl font-semibold ${isForYoungerKids ? 'font-lexend uppercase' : ''}`}>{text.title}</h4>
                                </CardHeader>
                                <CardContent className="flex-grow">
                                    <p className={`text-gray-600 ${isForYoungerKids ? 'font-lexend uppercase text-lg leading-relaxed' : ''}`}>
                                        {text.content.substring(0, 100)}...
                                    </p>
                                </CardContent>
                                <CardFooter>
                                    <Button onClick={() => handleStartEvaluation(text)} className="w-full" disabled={!studentName.trim()}>
                                        Seleccionar este texto
                                    </Button>
                                </CardFooter>
                            </Card>
                        ))}
                    </div>
                 </CardContent>
                 <CardFooter>
                    {!isStudentMode && (
                      <Link to="/dashboard" className="text-sm text-gray-500 hover:text-[#64B5F6] flex items-center gap-2">
                          Ir al Panel Profesional <Icon name="arrow-right" className="w-4 h-4" />
                      </Link>
                    )}
                 </CardFooter>
             </Card>
         )}

         {stage === 'reading' && selectedText && (
            <Card className="text-center">
                {!isRecording ? (
                    <>
                        <CardHeader>
                            <CardTitle>Prepárate para leer</CardTitle>
                            <p className="text-gray-500 mt-2">Haz clic en el botón para empezar a grabar.</p>
                        </CardHeader>
                        <CardContent className="my-6">
                            <p className={`text-left text-xl md:text-2xl leading-relaxed ${isForYoungerKids ? 'font-lexend uppercase' : ''}`}>
                                {selectedText.content}
                            </p>
                        </CardContent>
                        <CardFooter className="justify-center">
                            <Button onClick={startRecording} variant="primary" size="lg">
                                <Icon name="microphone" className="w-6 h-6 mr-2" />
                                Comenzar Grabación
                            </Button>
                        </CardFooter>
                    </>
                ) : (
                    <>
                        <CardHeader>
                            <CardTitle>Grabando... Lee el texto en voz alta</CardTitle>
                            <div className="flex items-center justify-center mt-4 text-2xl font-semibold text-red-500 animate-pulse">
                                <Icon name="microphone" className="w-8 h-8 mr-2"/>
                                <span>{new Date(time * 1000).toISOString().substr(14, 5)}</span>
                            </div>
                        </CardHeader>
                        <CardContent className="my-6">
                            <p className={`text-left text-xl md:text-2xl leading-relaxed ${isForYoungerKids ? 'font-lexend uppercase' : ''}`}>
                                {selectedText.content}
                            </p>
                        </CardContent>
                        <CardFooter className="justify-center">
                            <Button onClick={stopRecordingAndAnalyze} variant="danger" size="lg">
                                <Icon name="stop" className="w-6 h-6 mr-2" />
                                Finalizar y Analizar
                            </Button>
                        </CardFooter>
                    </>
                )}
            </Card>
         )}

         {stage === 'analyzing' && (
             <div className="text-center p-12">
                 <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-[#64B5F6] mx-auto"></div>
                 <h2 className="text-2xl font-semibold text-gray-700 mt-6">Analizando la lectura...</h2>
                 <p className="text-gray-500 mt-2">Nuestra IA está calculando la velocidad y precisión.</p>
             </div>
         )}
        
         {stage === 'results' && analysisResult && selectedText && (
            <Card>
                <div id="report" className="p-4 sm:p-6">
                    <CardHeader className="text-center px-0 pt-0">
                        <CardTitle className="text-3xl">Resultados de la Evaluación</CardTitle>
                        <p className="text-gray-500 mt-1">Lector: {analysisResult.studentName} | Nivel: {selectedLevelData?.label}</p>
                    </CardHeader>
                    <CardContent className="pt-6 px-0">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 text-center">
                            <div className="bg-[#E3F2FD] p-4 rounded-xl">
                                <p className="font-bold text-gray-700 text-sm sm:text-base">Velocidad (PPM)</p>
                                <p className="text-4xl sm:text-5xl font-bold text-gray-900 my-1 sm:my-2">{analysisResult.wpm.toFixed(0)}</p>
                                <p className={`font-semibold text-sm ${getBenchmarkStatus(analysisResult.wpm).color}`}>{getBenchmarkStatus(analysisResult.wpm).text}</p>
                            </div>
                            <div className="bg-[#E8F5E9] p-4 rounded-xl">
                                <p className="font-bold text-gray-700 text-sm sm:text-base">Precisión</p>
                                <p className="text-4xl sm:text-5xl font-bold text-gray-900 my-1 sm:my-2">{analysisResult.accuracy.toFixed(1)}%</p>
                                <p className="text-gray-600 text-sm">{analysisResult.errors.length} errores</p>
                            </div>
                             <div className="bg-orange-100 p-4 rounded-xl">
                                <p className="font-bold text-orange-800 text-sm sm:text-base">Tiempo de lectura</p>
                                <p className="text-4xl sm:text-5xl font-bold text-orange-900 my-1 sm:my-2">{new Date(time * 1000).toISOString().substr(14, 5)}</p>
                                <p className="text-orange-700 text-sm">{selectedText.wordCount} palabras</p>
                            </div>
                        </div>

                        <div className="mt-8">
                            <h4 className="text-lg font-semibold mb-2 text-gray-800">Texto con Errores Marcados</h4>
                            <div className="p-4 border rounded-lg bg-white text-gray-800 leading-relaxed">
                                {renderTextWithErrors(selectedText, analysisResult.errors)}
                            </div>
                        </div>
                        
                         <div className="mt-8">
                            <h4 className="text-lg font-semibold mb-2 text-gray-800">Análisis Cualitativo (IA)</h4>
                            <div className="p-4 border rounded-lg bg-white text-gray-700">
                               <p className="italic leading-relaxed">{analysisResult.qualitativeAnalysis || "Generando análisis..."}</p>
                            </div>
                        </div>
                    </CardContent>
                </div>
                <CardFooter className="justify-between items-center">
                    <Button onClick={resetState} variant="secondary">Nueva Evaluación</Button>
                    <Button onClick={handleDownloadReport}>
                        <Icon name="download" className="w-5 h-5 mr-2" />
                        Descargar Informe
                    </Button>
                </CardFooter>
            </Card>
         )}
      </div>
       <footer className="text-center text-sm text-gray-500 mt-8">
          Hecho con ❤️ por @psp.silviaojeda y un Asistente I.A.
      </footer>
    </div>
  );
};

export default Evaluation;