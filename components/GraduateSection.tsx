import React, { useState, useEffect } from 'react';
import { GRADUATE_DATA, CLINICAL_RESOURCES, RESEARCH_IDEAS, RESEARCH_PAPERS } from '../constants';
import { FileText, Download, GitBranch, CheckCircle, XCircle, AlertCircle, Database, Book, FolderOpen, HeartPulse, Stethoscope, Pill, Lightbulb, Target, Filter } from 'lucide-react';
import { GraduateMilestone } from '../types';

export const GraduateSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'roadmap' | 'papers' | 'clinical'>('roadmap');
  
  // 1. 安全初始化 activeStage (防止 GRADUATE_DATA 为空时崩溃)
  const [activeStage, setActiveStage] = useState<GraduateMilestone | null>(null);

  useEffect(() => {
    if (GRADUATE_DATA && GRADUATE_DATA.length > 0) {
      setActiveStage(GRADUATE_DATA[0]);
    }
  }, []);

  // 2. 安全获取数组 (防止 undefined 报错)
  const poolIdeas = (RESEARCH_IDEAS || []).filter(i => i.status === 'pool');
  const filteringIdeas = (RESEARCH_IDEAS || []).filter(i => i.status === 'filtering');
  const targetIdea = (RESEARCH_IDEAS || []).find(i => i.status === 'target');
  const safePapers = RESEARCH_PAPERS || [];
  const safeClinical = CLINICAL_RESOURCES || [];

  return (
    <section id="academic" className="py-20 bg-space-black relative min-h-screen">
       <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
          <div className="text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-bold font-orbitron mb-2 text-white">
              <span className="text-medical-blue">研途</span>与临床 (Research & Clinical)
            </h2>
            <p className="text-gray-400 text-sm">在职研究生的思考轨迹：从灵感到开题</p>
          </div>

          <div className="flex bg-white/5 p-1 rounded-lg border border-white/10 overflow-x-auto max-w-full no-scrollbar">
             <button onClick={() => setActiveTab('roadmap')} className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-bold transition-all whitespace-nowrap ${activeTab === 'roadmap' ? 'bg-medical-blue text-black shadow-lg' : 'text-gray-400 hover:text-white'}`}><GitBranch size={16}/> 开题路线图</button>
             <button onClick={() => setActiveTab('papers')} className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-bold transition-all whitespace-nowrap ${activeTab === 'papers' ? 'bg-purple-500 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}><FileText size={16}/> 文献阅览室</button>
             <button onClick={() => setActiveTab('clinical')} className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-bold transition-all whitespace-nowrap ${activeTab === 'clinical' ? 'bg-emerald-500 text-black shadow-lg' : 'text-gray-400 hover:text-white'}`}><Database size={16}/> 重症资料库</button>
          </div>
        </div>

        {/* TAB 1: Roadmap */}
        {activeTab === 'roadmap' && (
          <div className="animate-fade-in space-y-8">
            {/* 如果没有 activeStage，显示占位符而不是崩掉 */}
            {!activeStage ? (
              <div className="text-center py-10 border border-dashed border-gray-700 rounded-xl text-gray-500">
                暂无研究生阶段数据，请检查 constants.ts
              </div>
            ) : (
              <div className="bg-gradient-to-r from-medical-blue/10 to-transparent border-l-4 border-medical-blue p-4 rounded-r-lg">
                 {/* 安全访问属性 */}
                 <h3 className="text-white font-bold mb-1">当前阶段：{activeStage.title || '未知阶段'}</h3>
                 <p className="text-gray-400 text-sm">{activeStage.description || '暂无描述'}</p>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Pool */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-yellow-500 font-bold border-b border-white/10 pb-2"><Lightbulb size={20}/> 灵感池 (Idea Pool)</div>
                {poolIdeas.map((idea, idx) => (
                  <div key={idea.id || idx} className="bg-white/5 p-4 rounded-xl border border-white/5 hover:border-yellow-500/50 transition-colors">
                    <div className="flex justify-between mb-2"><span className="text-[10px] bg-yellow-500/20 text-yellow-500 px-2 py-0.5 rounded">{idea.tag}</span><span className="text-xs text-gray-500">可行性: {idea.feasibility}/10</span></div>
                    <h4 className="text-white font-bold text-sm mb-2">{idea.title}</h4><p className="text-xs text-gray-400">{idea.notes}</p>
                  </div>
                ))}
                {poolIdeas.length === 0 && <div className="text-xs text-gray-600 italic text-center py-4">暂无灵感</div>}
              </div>
              {/* Filtering */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-purple-400 font-bold border-b border-white/10 pb-2"><Filter size={20}/> 深度评估 (Filtering)</div>
                {filteringIdeas.map((idea, idx) => (
                  <div key={idea.id || idx} className="bg-purple-900/20 p-4 rounded-xl border border-purple-500/30">
                    <div className="flex justify-between mb-2"><span className="text-[10px] bg-purple-500/20 text-purple-400 px-2 py-0.5 rounded">{idea.tag}</span><span className="text-xs text-gray-400">可行性: {idea.feasibility}/10</span></div>
                    <h4 className="text-white font-bold text-sm mb-2">{idea.title}</h4><p className="text-xs text-gray-300">{idea.notes}</p>
                  </div>
                ))}
                {filteringIdeas.length === 0 && <div className="text-xs text-gray-600 italic text-center py-4">暂无评估项目</div>}
              </div>
              {/* Target */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-medical-blue font-bold border-b border-white/10 pb-2"><Target size={20}/> 拟定方向 (Target)</div>
                {targetIdea ? (
                  <div className="bg-gradient-to-b from-medical-blue/20 to-transparent p-6 rounded-xl border border-medical-blue/50 shadow-[0_0_30px_rgba(77,166,255,0.1)] relative overflow-hidden">
                    <div className="relative z-10"><span className="inline-block mb-3 text-[10px] bg-medical-blue text-black font-bold px-2 py-1 rounded">PRIORITY 1</span><h4 className="text-xl font-bold text-white mb-4">{targetIdea.title}</h4><div className="bg-black/40 p-3 rounded-lg text-xs text-gray-300 mb-4 border border-white/5">💡 {targetIdea.notes}</div></div>
                  </div>
                ) : <div className="text-center p-8 text-gray-500 border-2 border-dashed border-gray-800 rounded-xl">暂无目标</div>}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Papers */}
        {activeTab === 'papers' && (
          <div className="animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Reviews */}
              <div className="bg-[#0d1117] border border-white/10 rounded-2xl p-6">
                <h3 className="text-lg font-bold text-white mb-4 pb-2 border-b border-white/10 flex items-center gap-2"><Book className="text-yellow-500"/> 综述 (Reviews)</h3>
                <div className="space-y-2">
                  {safePapers.filter(p => p.category === 'review').map((paper, i) => (
                    <a key={i} href={paper.path} target="_blank" className="block p-3 rounded bg-white/5 hover:bg-white/10 border border-transparent hover:border-yellow-500/30 transition-all group">
                      <div className="flex items-start gap-3"><FileText size={16} className="text-gray-500 group-hover:text-yellow-500 mt-1 flex-shrink-0"/><div className="text-sm text-gray-300 group-hover:text-white line-clamp-2">{paper.title}</div></div>
                    </a>
                  ))}
                  {safePapers.filter(p => p.category === 'review').length === 0 && <p className="text-xs text-gray-600 italic py-4 text-center">暂无综述文献</p>}
                </div>
              </div>
              {/* Clinical */}
              <div className="bg-[#0d1117] border border-white/10 rounded-2xl p-6">
                <h3 className="text-lg font-bold text-white mb-4 pb-2 border-b border-white/10 flex items-center gap-2"><GitBranch className="text-medical-blue"/> 临床研究 (Clinical)</h3>
                <div className="space-y-2">
                  {safePapers.filter(p => p.category === 'clinical').map((paper, i) => (
                    <a key={i} href={paper.path} target="_blank" className="block p-3 rounded bg-white/5 hover:bg-white/10 border border-transparent hover:border-medical-blue/30 transition-all group">
                      <div className="flex items-start gap-3"><FileText size={16} className="text-gray-500 group-hover:text-medical-blue mt-1 flex-shrink-0"/><div className="text-sm text-gray-300 group-hover:text-white line-clamp-2">{paper.title}</div></div>
                    </a>
                  ))}
                  {safePapers.filter(p => p.category === 'clinical').length === 0 && <p className="text-xs text-gray-600 italic py-4 text-center">暂无临床文献</p>}
                </div>
              </div>
              {/* Methodology */}
              <div className="bg-[#0d1117] border border-white/10 rounded-2xl p-6">
                <h3 className="text-lg font-bold text-white mb-4 pb-2 border-b border-white/10 flex items-center gap-2"><Database className="text-purple-500"/> 方法学 (Methodology)</h3>
                <div className="space-y-2">
                  {safePapers.filter(p => p.category === 'methodology').map((paper, i) => (
                    <a key={i} href={paper.path} target="_blank" className="block p-3 rounded bg-white/5 hover:bg-white/10 border border-transparent hover:border-purple-500/30 transition-all group">
                      <div className="flex items-start gap-3"><FileText size={16} className="text-gray-500 group-hover:text-purple-500 mt-1 flex-shrink-0"/><div className="text-sm text-gray-300 group-hover:text-white line-clamp-2">{paper.title}</div></div>
                    </a>
                  ))}
                  {safePapers.filter(p => p.category === 'methodology').length === 0 && <p className="text-xs text-gray-600 italic py-4 text-center">暂无方法学文献</p>}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: Clinical Resources */}
        {activeTab === 'clinical' && (
          <div className="animate-fade-in"><div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-[#0d1117] border border-white/10 rounded-2xl p-6"><h3 className="flex items-center gap-2 text-lg font-bold text-white mb-4 pb-2 border-b border-white/10"><Book className="text-emerald-500"/> 专业书籍 (Textbooks)</h3><div className="space-y-3">{safeClinical.filter(r => r.category === 'textbook').map(res => (<a key={res.id} href={res.nasPath} target="_blank" className="group flex items-start gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"><div className="w-10 h-14 bg-emerald-900/30 border border-emerald-500/30 rounded flex items-center justify-center text-xs font-bold text-emerald-500">PDF</div><div><h4 className="text-sm font-bold text-gray-200 group-hover:text-emerald-400">{res.title}</h4><p className="text-xs text-gray-500">{res.author}</p><div className="mt-1 flex gap-2 text-[10px] text-gray-600 font-mono"><span>{res.size}</span></div></div></a>))}</div></div>
              <div className="bg-[#0d1117] border border-white/10 rounded-2xl p-6"><h3 className="flex items-center gap-2 text-lg font-bold text-white mb-4 pb-2 border-b border-white/10"><Stethoscope className="text-neon-cyan"/> 指南与规范 (Guidelines)</h3><div className="space-y-3">{safeClinical.filter(r => r.category === 'guideline').map(res => (<a key={res.id} href={res.nasPath} target="_blank" className="group flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"><FileText className="text-neon-cyan flex-shrink-0" size={20}/><div className="flex-grow min-w-0"><h4 className="text-sm font-bold text-gray-200 truncate group-hover:text-neon-cyan">{res.title}</h4><div className="flex gap-2 text-[10px] text-gray-600 font-mono"><span>PDF</span></div></div><Download size={14} className="text-gray-600 group-hover:text-white"/></a>))}
              {safeClinical.filter(r => r.category === 'personal_notes').map(res => (<a key={res.id} href={res.nasPath} target="_blank" className="group flex items-center gap-3 p-3 rounded-lg bg-yellow-900/10 border border-yellow-500/20 hover:bg-yellow-900/20 transition-colors cursor-pointer"><HeartPulse className="text-yellow-500 flex-shrink-0" size={20}/><div className="flex-grow min-w-0"><h4 className="text-sm font-bold text-yellow-500 truncate">{res.title}</h4><p className="text-xs text-yellow-700/70">个人整理笔记</p></div></a>))}</div></div>
              <div className="bg-[#0d1117] border border-white/10 rounded-2xl p-6"><h3 className="flex items-center gap-2 text-lg font-bold text-white mb-4 pb-2 border-b border-white/10"><Pill className="text-neon-pink"/> 药典与工具 (Tools)</h3><div className="grid grid-cols-2 gap-3">{safeClinical.filter(r => r.category === 'drug').map(res => (<a key={res.id} href={res.nasPath} target="_blank" className="col-span-2 group flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors cursor-pointer border border-dashed border-gray-800 hover:border-neon-pink/50"><div className="p-2 bg-neon-pink/10 rounded-full"><Database size={16} className="text-neon-pink"/></div><div><h4 className="text-sm font-bold text-gray-200">{res.title}</h4><p className="text-[10px] text-gray-500">点击下载 / 打开</p></div></a>))}<div className="h-20 bg-white/5 rounded-lg flex flex-col items-center justify-center text-gray-600 border border-white/5 hover:border-gray-500 transition-colors cursor-pointer"><span className="text-xs font-bold">QTc Calculator</span></div></div></div>
          </div></div>
        )}
       </div>
    </section>
  );
};