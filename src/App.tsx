import React, { useState, useEffect, useMemo } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { CheckCircle2, XCircle, ArrowRight, RotateCcw, AlertTriangle, Check, X } from 'lucide-react';
import { rawQuestions, Question, MultipleChoiceQuestion, TrueFalseQuestion, TrueFalseStatement } from './data';
import { Analytics } from '@vercel/analytics/react';

// --- Utility Functions ---
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

function shuffleArray<T>(array: T[]): T[] {
  const newArr = [...array];
  for (let i = newArr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
  }
  return newArr;
}

// --- Types ---
type AnswerState = 'unanswered' | 'correct' | 'incorrect';

interface QuizState {
  questions: Question[];
  currentIndex: number;
  mcAnswers: Record<string, number>; // questionId -> selectedOptionIndex (the original index)
  tfAnswers: Record<string, Record<string, boolean>>; // questionId -> { statementId -> selected value (true/false) }
  mode: 'welcome' | 'playing' | 'results' | 'review_all';
  reviewOnlyMistakes: boolean;
}

export default function App() {
  const [state, setState] = useState<QuizState>({
    questions: [],
    currentIndex: 0,
    mcAnswers: {},
    tfAnswers: {},
    mode: 'welcome',
    reviewOnlyMistakes: false,
  });

  // Highlight state for the 1s delay
  const [flashState, setFlashState] = useState<boolean>(false);

  // We maintain a stable shuffled version of options for Multiple Choice to prevent re-renders
  const [shuffledMCOptions, setShuffledMCOptions] = useState<Record<string, { originalIndex: number; text: string }[]>>({});
  const [shuffledTFStatements, setShuffledTFStatements] = useState<Record<string, TrueFalseStatement[]>>({});

  const startQuiz = (onlyMistakes: boolean = false) => {
    let qsToPlay = [...rawQuestions];

    if (onlyMistakes) {
      qsToPlay = rawQuestions.filter((q) => {
        if (q.type === 'multiple-choice') {
          return state.mcAnswers[q.id] !== q.correctOptionIndex;
        } else {
          return q.statements.some(
            (stmt) => state.tfAnswers[q.id]?.[stmt.id] !== stmt.isTrue
          );
        }
      });
    }

    if (qsToPlay.length === 0) {
      alert('Bạn không có câu sai nào cả! Tuyệt vời!');
      return;
    }

    const shuffled = shuffleArray(qsToPlay);

    // Prepare shuffled options for MC questions
    const newShuffledMCOptions: Record<string, { originalIndex: number; text: string }[]> = {};
    const newShuffledTFStatements: Record<string, TrueFalseStatement[]> = {};
    shuffled.forEach(q => {
      if (q.type === 'multiple-choice') {
        const optionsWithOriginalIndex = q.options.map((opt, idx) => ({ originalIndex: idx, text: opt }));
        newShuffledMCOptions[q.id] = shuffleArray(optionsWithOriginalIndex);
      } else if (q.type === 'true-false') {
        newShuffledTFStatements[q.id] = shuffleArray([...q.statements]);
      }
    });

    setShuffledMCOptions(newShuffledMCOptions);
    setShuffledTFStatements(newShuffledTFStatements);
    setState({
      questions: shuffled,
      currentIndex: 0,
      mcAnswers: {},
      tfAnswers: {},
      mode: 'playing',
      reviewOnlyMistakes: onlyMistakes,
    });
    setFlashState(false);
  };

  const handleNext = () => {
    if (state.currentIndex < state.questions.length - 1) {
      setState(prev => ({ ...prev, currentIndex: prev.currentIndex + 1 }));
    } else {
      setState(prev => ({ ...prev, mode: 'results' }));
    }
  };

  const currentQ = state.questions[state.currentIndex];

  useEffect(() => {
    if (state.mode === 'playing' && currentQ) {
      if (currentQ.type === 'multiple-choice') {
        const answeredIndex = state.mcAnswers[currentQ.id];
        if (answeredIndex !== undefined) {
          setFlashState(true);
          const timer = setTimeout(() => {
            setFlashState(false);
            handleNext();
          }, 1500);
          return () => clearTimeout(timer);
        }
      } else if (currentQ.type === 'true-false') {
        const answers = state.tfAnswers[currentQ.id] || {};
        if (Object.keys(answers).length === currentQ.statements.length) {
          setFlashState(true);
          const timer = setTimeout(() => {
            setFlashState(false);
            handleNext();
          }, 2000);
          return () => clearTimeout(timer);
        }
      }
    }
  }, [state.mcAnswers, state.tfAnswers, currentQ, state.mode]);


  const onMCSelect = (questionId: string, originalOptionIndex: number) => {
    if (state.mcAnswers[questionId] !== undefined) return; // Prevent changing answer
    setState(prev => ({
      ...prev,
      mcAnswers: { ...prev.mcAnswers, [questionId]: originalOptionIndex }
    }));
  };

  const onTFSelect = (questionId: string, statementId: string, value: boolean) => {
    setState(prev => ({
      ...prev,
      tfAnswers: {
        ...prev.tfAnswers,
        [questionId]: {
          ...(prev.tfAnswers[questionId] || {}),
          [statementId]: value
        }
      }
    }));
  };

  if (state.mode === 'welcome') {
    return (
      <>
        <Analytics />
        <div className="flex flex-col h-screen w-full bg-slate-50 text-slate-900 font-sans items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-2xl p-8 border border-slate-200 shadow-sm text-center">
          <div className="w-16 h-16 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-2xl mx-auto mb-6">12</div>
          <h1 className="text-2xl font-bold leading-tight mb-2">ÔN TẬP GDKT-PL</h1>
          <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-8">Kiểm tra cuối kì II (2025-2026)</p>
          <div className="space-y-4">
            <button
              onClick={() => startQuiz(false)}
              className="w-full py-3 px-6 bg-indigo-600 text-white rounded-full font-semibold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-100"
            >
              Bắt đầu làm bài
            </button>
          </div>
        </div>
      </div>
      </>
    );
  }

  if (state.mode === 'results') {
    let correctMC = 0;
    let totalMC = 0;
    let correctTF = 0;
    let totalTF = 0;
    let hasMistakes = false;

    state.questions.forEach(q => {
      if (q.type === 'multiple-choice') {
        totalMC++;
        if (state.mcAnswers[q.id] === q.correctOptionIndex) correctMC++;
        else hasMistakes = true;
      } else {
        q.statements.forEach(stmt => {
          totalTF++;
          if (state.tfAnswers[q.id]?.[stmt.id] === stmt.isTrue) correctTF++;
          else hasMistakes = true;
        });
      }
    });

    return (
      <>
        <Analytics />
        <div className="flex flex-col min-h-screen w-full bg-slate-50 text-slate-900 font-sans py-12 px-4 items-center justify-center">
        <div className="max-w-2xl w-full bg-white rounded-2xl p-8 border border-slate-200 shadow-sm text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 mb-6">
            <CheckCircle2 size={40} />
          </div>
          <h2 className="text-3xl font-bold mb-6">Hoàn thành bài tập!</h2>
          
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Trắc nghiệm</p>
              <p className="text-3xl font-bold text-slate-800">{correctMC} <span className="text-lg text-slate-400">/ {totalMC}</span></p>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Đúng / Sai</p>
              <p className="text-3xl font-bold text-slate-800">{correctTF} <span className="text-lg text-slate-400">/ {totalTF}</span></p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setState(p => ({ ...p, mode: 'review_all' }))}
              className="px-6 py-2 bg-indigo-600 text-white rounded-full font-semibold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-100"
            >
              Xem lại toàn bộ
            </button>
            {hasMistakes && (
              <button
                onClick={() => startQuiz(true)}
                className="px-6 py-2 border border-rose-200 hover:bg-rose-50 text-rose-600 rounded-full font-bold transition-colors flex items-center gap-2 justify-center"
              >
                <RotateCcw size={18} /> Ôn lại câu sai
              </button>
            )}
            <button
              onClick={() => setState({ questions: [], currentIndex: 0, mcAnswers: {}, tfAnswers: {}, mode: 'welcome', reviewOnlyMistakes: false })}
              className="px-6 py-2 bg-white border border-slate-200 text-slate-600 rounded-full font-bold hover:bg-slate-50 transition-colors"
            >
              Về trang chủ
            </button>
          </div>
        </div>
      </div>
      </>
    );
  }

  if (state.mode === 'review_all') {
    return (
      <>
        <Analytics />
        <div className="flex flex-col min-h-screen w-full bg-slate-50 text-slate-900 font-sans overflow-y-auto">
        <header className="flex items-center justify-between px-8 py-4 bg-white border-b border-slate-200 shadow-sm sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">12</div>
            <div>
              <h1 className="text-lg font-bold leading-tight">Xem lại bài làm</h1>
              <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Ôn tập GDKT-PL 12</p>
            </div>
          </div>
          <button
             onClick={() => setState({ questions: [], currentIndex: 0, mcAnswers: {}, tfAnswers: {}, mode: 'welcome', reviewOnlyMistakes: false })}
             className="px-6 py-2 bg-white border border-slate-200 text-slate-800 rounded-full font-bold hover:bg-slate-50 transition-colors"
          >
            Về trang chủ
          </button>
        </header>

        <main className="max-w-3xl mx-auto p-8 w-full space-y-6">
          {state.questions.map((q, idx) => (
            <div key={q.id} className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-md text-xs font-bold uppercase">Câu {idx + 1}</span>
                <span className="text-sm text-slate-400">{q.type === 'multiple-choice' ? 'Trắc nghiệm' : 'Đúng/Sai'}</span>
              </div>
              <h3 className="text-lg leading-relaxed text-slate-800 mb-6 font-medium">{q.text}</h3>
              
              {q.type === 'multiple-choice' && (
                <div className="space-y-3">
                  {q.options.map((opt, optIdx) => {
                    const isCorrect = q.correctOptionIndex === optIdx;
                    const isSelected = state.mcAnswers[q.id] === optIdx;
                    
                    let blockClass = "border-slate-100 bg-slate-50 text-slate-800";
                    if (isCorrect) blockClass = "border-emerald-500 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-100";
                    else if (isSelected && !isCorrect) blockClass = "border-rose-500 bg-rose-50 text-rose-900 ring-2 ring-rose-100";

                    return (
                      <div key={optIdx} className={cn("p-4 rounded-xl border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm font-medium", blockClass)}>
                        <span>{opt}</span>
                        {isCorrect && <CheckCircle2 className="text-emerald-500 shrink-0" size={20} />}
                        {isSelected && !isCorrect && <XCircle className="text-rose-500 shrink-0" size={20} />}
                      </div>
                    )
                  })}
                </div>
              )}

              {q.type === 'true-false' && (
                <div className="space-y-4">
                  {q.statements.map(stmt => {
                    const ans = state.tfAnswers[q.id]?.[stmt.id];
                    const isCorrect = ans === stmt.isTrue;
                    
                    let blockClass = "border-slate-100 bg-slate-50";
                    if (ans !== undefined) {
                      blockClass = isCorrect ? "border-emerald-500 bg-emerald-50 ring-2 ring-emerald-100" : "border-rose-500 bg-rose-50 ring-2 ring-rose-100";
                    }

                    return (
                      <div key={stmt.id} className={cn("p-4 rounded-xl border flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between", blockClass)}>
                        <span className="text-sm font-medium flex-1">{stmt.text}</span>
                        <div className="flex items-center gap-2 font-medium shrink-0">
                          <span className="text-slate-500 mr-2 text-xs uppercase tracking-wider">
                            Đáp án: {stmt.isTrue ? "Đ" : "S"}
                          </span>
                          {ans !== undefined && (
                            <span className={isCorrect ? "text-emerald-700 font-bold flex items-center gap-1" : "text-rose-700 font-bold flex items-center gap-1"}>
                              (Chọn: {ans ? "Đ" : "S"})
                              {isCorrect ? <CheckCircle2 size={16}/> : <XCircle size={16} />}
                            </span>
                          )}
                          {ans === undefined && <span className="text-slate-400 italic text-sm">Chưa chọn</span>}
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          ))}
        </main>
      </div>
      </>
    );
  }

  if (!currentQ) return null;

  return (
    <>
      <Analytics />
      <div className="flex flex-col h-screen w-full bg-slate-50 text-slate-900 font-sans overflow-hidden">
      <header className="flex items-center justify-between px-4 sm:px-8 py-4 bg-white border-b border-slate-200 shadow-sm shrink-0">
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex w-10 h-10 bg-indigo-600 rounded-lg items-center justify-center text-white font-bold">12</div>
          <div>
            <h1 className="text-lg font-bold leading-tight">ÔN TẬP KIỂM TRA CUỐI KÌ II</h1>
            <p className="text-[10px] sm:text-xs text-slate-500 uppercase tracking-wider font-semibold">Môn: GDKT & PL • Năm học: 2025-2026</p>
          </div>
        </div>
        <div className="flex items-center gap-4 sm:gap-6">
          <div className="text-right hidden sm:block">
            <p className="text-xs text-slate-400 font-medium uppercase tracking-widest">Tiến độ</p>
            <p className="text-xl font-bold text-slate-800">{state.currentIndex + 1} <span className="text-sm font-medium text-slate-400">/ {state.questions.length}</span></p>
          </div>
          <button 
           onClick={() => setState(prev => ({ ...prev, mode: 'results' }))}
           className="px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded-full text-sm font-bold hover:bg-slate-50 transition-colors shadow-sm">
             Kết thúc
          </button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        <main className="flex-1 p-3 sm:p-8 overflow-y-auto bg-slate-50">
          <div className="max-w-3xl mx-auto space-y-3 sm:space-y-6 pb-20 sm:pb-8">
            
            <div className="flex items-center justify-between px-1 sm:px-0">
              <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-md text-[10px] sm:text-xs font-bold uppercase tracking-wider">
                Câu {state.currentIndex + 1}
              </span>
              <span className="text-xs sm:text-sm text-slate-400 font-medium">{currentQ.type === 'multiple-choice' ? 'Trắc nghiệm' : 'Đúng/Sai'}</span>
            </div>

            <div className="w-full h-1.5 sm:hidden bg-slate-200 rounded-full overflow-hidden shrink-0 mt-1 mb-3">
               <div 
                 className="h-full bg-indigo-500 rounded-full transition-all duration-300 ease-out"
                 style={{ width: `${((state.currentIndex) / state.questions.length) * 100}%` }}
               />
            </div>

            <div className="bg-white rounded-[1.5rem] sm:rounded-3xl p-5 sm:p-10 border border-slate-100 shadow-[0_4px_24px_-8px_rgba(0,0,0,0.05)]">
              <p className="text-[1.05rem] sm:text-[1.25rem] leading-relaxed sm:leading-loose text-slate-700 mb-6 sm:mb-10 font-medium">
                {currentQ.text}
              </p>

              {currentQ.type === 'multiple-choice' && (
                <div className="space-y-3 sm:space-y-4">
                  {shuffledMCOptions[currentQ.id]?.map((opt, displayIndex) => {
                    const isSelected = state.mcAnswers[currentQ.id] === opt.originalIndex;
                    const isCorrectAnswer = currentQ.correctOptionIndex === opt.originalIndex;
                    const isAnswered = state.mcAnswers[currentQ.id] !== undefined;

                    let buttonClass = "border-slate-200 bg-white hover:border-indigo-300 hover:bg-slate-50 shadow-sm";
                    let letterClass = "bg-slate-100 text-slate-600 border border-slate-200 group-hover:bg-indigo-50 group-hover:text-indigo-600 group-hover:border-indigo-200";
                    let textClass = "text-slate-700";
                    let icon = null;

                    if (isAnswered) {
                      if (isCorrectAnswer && flashState) {
                         buttonClass = "border-emerald-500 bg-emerald-50 ring-1 ring-emerald-500 shadow-sm";
                         letterClass = "bg-emerald-500 text-white border-emerald-500";
                         textClass = "text-emerald-900";
                         icon = <CheckCircle2 className="text-emerald-600" size={24} />;
                      } else if (isSelected && !isCorrectAnswer) {
                         buttonClass = "border-rose-300 bg-rose-50 shadow-sm";
                         letterClass = "bg-rose-500 text-white border-rose-500";
                         textClass = "text-rose-900";
                         icon = <XCircle className="text-rose-500" size={24} />;
                      } else {
                         buttonClass = "border-slate-100 bg-slate-50/50 opacity-50 shadow-none";
                         letterClass = "bg-slate-100 text-slate-400 border-slate-200";
                         textClass = "text-slate-500";
                      }
                    }

                    return (
                      <button
                        key={opt.originalIndex}
                        disabled={isAnswered}
                        onClick={() => onMCSelect(currentQ.id, opt.originalIndex)}
                        className={cn(
                          "group w-full flex items-center justify-between p-3 sm:p-5 rounded-2xl border transition-all text-left",
                          buttonClass
                        )}
                      >
                        <div className="flex items-center gap-3 sm:gap-6 pr-2 sm:pr-4">
                          <div className={cn("shrink-0 w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-lg text-sm sm:text-base font-bold transition-colors", letterClass)}>
                            {['A', 'B', 'C', 'D'][displayIndex]}
                          </div>
                          <span className={cn("text-[0.95rem] sm:text-[1.05rem] leading-snug sm:leading-relaxed font-medium transition-colors", textClass)}>
                            {opt.text}
                          </span>
                        </div>
                        {icon && <div className="shrink-0">{icon}</div>}
                      </button>
                    );
                  })}
                </div>
              )}

              {currentQ.type === 'true-false' && (
                <div className="space-y-4">
                  {(shuffledTFStatements[currentQ.id] || currentQ.statements).map(stmt => {
                    const ans = state.tfAnswers[currentQ.id]?.[stmt.id];
                    const isCorrect = ans === stmt.isTrue;
                    const allAnswered = Object.keys(state.tfAnswers[currentQ.id] || {}).length === currentQ.statements.length;

                    let rowClass = "border-slate-200 bg-white hover:border-indigo-300 shadow-sm";
                    let textClass = "text-slate-700";
                    
                    if (allAnswered && flashState) {
                      if (isCorrect) {
                        rowClass = "border-emerald-500 bg-emerald-50 ring-1 ring-emerald-500 shadow-sm";
                        textClass = "text-emerald-900";
                      } else {
                        rowClass = "border-rose-300 bg-rose-50 shadow-sm";
                        textClass = "text-rose-900";
                      }
                    }

                    return (
                      <div key={stmt.id} className={cn("group flex flex-col p-4 sm:p-5 rounded-2xl border transition-all gap-4 sm:gap-5", rowClass)}>
                        <span className={cn("text-[0.95rem] sm:text-[1.05rem] leading-relaxed font-medium flex-1 transition-colors", textClass)}>
                          {stmt.text}
                        </span>
                        <div className="flex gap-3 w-full sm:w-auto sm:self-start">
                          <button
                            disabled={allAnswered && flashState}
                            onClick={() => onTFSelect(currentQ.id, stmt.id, true)}
                            className={cn(
                              "flex-1 sm:w-28 py-3 sm:py-2.5 rounded-xl text-sm font-bold transition-all border",
                              ans === true 
                                ? "bg-indigo-600 border-indigo-600 text-white shadow-[0_2px_10px_-2px_rgba(79,70,229,0.4)]" 
                                : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-emerald-50 hover:text-emerald-600 hover:border-emerald-300"
                            )}
                          >
                            ĐÚNG
                          </button>
                          <button
                             disabled={allAnswered && flashState}
                             onClick={() => onTFSelect(currentQ.id, stmt.id, false)}
                             className={cn(
                              "flex-1 sm:w-28 py-3 sm:py-2.5 rounded-xl text-sm font-bold transition-all border",
                              ans === false 
                                ? "bg-indigo-600 border-indigo-600 text-white shadow-[0_2px_10px_-2px_rgba(79,70,229,0.4)]" 
                                : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-300"
                            )}
                          >
                            SAI
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="flex justify-between items-center pt-4 hidden sm:flex">
              <span className="text-slate-400 text-sm font-medium">Bài làm được tự động lưu.</span>
              {/* Optional: Navigation buttons if needed, currently auto-advances so maybe not strictly needed */}
            </div>

          </div>
        </main>
        
        {/* Sidebar purely for visual progress like in the theme, optional but nice to have */}
        <aside className="w-80 bg-white border-l border-slate-200 p-6 flex flex-col hidden lg:flex">
          <div className="mb-8">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Tiến độ làm bài</h3>
            <div className="flex items-end gap-2 mb-2">
              <span className="text-3xl font-bold text-slate-800">{state.currentIndex + 1}</span>
              <span className="text-slate-400 font-medium mb-1">/ {state.questions.length} câu</span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-emerald-500 rounded-full transition-all duration-300" 
                style={{ width: `${((state.currentIndex) / state.questions.length) * 100}%` }}
              ></div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto pr-2">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Bản đồ câu hỏi</h3>
            <div className="grid grid-cols-5 gap-2">
              {state.questions.map((q, idx) => {
                let cellClass = "bg-slate-100 text-slate-400 border border-dashed border-slate-300"; // not reached yet
                
                if (idx < state.currentIndex) {
                   cellClass = "bg-emerald-500 text-white border-emerald-500";
                } else if (idx === state.currentIndex) {
                   cellClass = "bg-indigo-600 text-white ring-4 ring-indigo-100 border-indigo-600";
                }

                return (
                  <div key={q.id} className={cn("aspect-square flex items-center justify-center rounded-lg text-xs font-bold", cellClass)}>
                    {idx + 1}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-6 p-4 bg-indigo-50 rounded-xl border border-indigo-100 shrink-0">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></div>
              <span className="text-xs font-bold text-indigo-700 uppercase">Auto Next</span>
            </div>
            <p className="text-[11px] text-indigo-600 leading-snug">Câu hỏi sẽ tự động chuyển sau khi trả lời đủ.</p>
          </div>
        </aside>

      </div>
    </div>
    </>
  );
}


