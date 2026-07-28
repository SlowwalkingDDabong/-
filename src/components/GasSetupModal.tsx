import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  X, Database, Copy, Check, ExternalLink, HardDrive, RefreshCw,
  Code, Info, CheckCircle2, AlertTriangle, Sparkles
} from 'lucide-react';
import { GAS_CODE_EXAMPLE, GAS_GUIDE_STEPS } from '../constants/gasScript';
import { setGasUrl, fetchRecordsFromGas } from '../utils/storage';

interface GasSetupModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentGasUrl: string;
  onGasUrlSaved: (newUrl: string) => void;
  onSyncGasData: () => Promise<void>;
}

export const GasSetupModal: React.FC<GasSetupModalProps> = ({
  isOpen,
  onClose,
  currentGasUrl,
  onGasUrlSaved,
  onSyncGasData,
}) => {
  const [urlInput, setUrlInput] = useState<string>(currentGasUrl);
  const [activeTab, setActiveTab] = useState<'guide' | 'code'>('guide');
  const [copiedCode, setCopiedCode] = useState<boolean>(false);
  const [isTesting, setIsTesting] = useState<boolean>(false);
  const [testResult, setTestResult] = useState<{ success?: boolean; message?: string } | null>(null);

  if (!isOpen) return null;

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(GAS_CODE_EXAMPLE);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } catch (err) {
      console.error('Failed to copy code:', err);
    }
  };

  const handleSaveUrl = async () => {
    const trimmed = urlInput.trim();
    setGasUrl(trimmed);
    onGasUrlSaved(trimmed);
    if (trimmed) {
      await onSyncGasData();
    }
    onClose();
  };

  const handleTestConnection = async () => {
    if (!urlInput.trim()) {
      setTestResult({ success: false, message: '구글 앱스 스크립트 URL을 입력해 주세요.' });
      return;
    }
    setIsTesting(true);
    setTestResult(null);

    const res = await fetchRecordsFromGas(urlInput.trim());
    setIsTesting(false);
    if (res.success) {
      setTestResult({
        success: true,
        message: `연동 성공! 시트에서 ${res.records?.length || 0}건의 독서 서평 데이터를 동기화했습니다.`
      });
    } else {
      setTestResult({
        success: false,
        message: res.error || '연동 테스트에 실패했습니다. 배포 권한("모든 사용자")을 확인해 주세요.'
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="bg-[#FFFDF9] rounded-3xl shadow-2xl border-2 border-[#EADFCB] max-w-2xl w-full p-6 sm:p-8 my-8 relative overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-start justify-between pb-4 border-b border-[#EADFCB] mb-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-[#0F2B5C] text-amber-300 rounded-2xl border border-blue-900 shadow-sm">
              <Database className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-amber-400 text-slate-950 text-[10px] font-black px-2 py-0.5 rounded uppercase">
                  구글 시트 연동
                </span>
                <h2 className="text-xl font-black text-slate-900 font-serif">
                  구글 앱스 스크립트(GAS) 동기화
                </h2>
              </div>
              <p className="text-xs text-slate-600 mt-1">
                학급 독서록을 구글 시트 무료 백엔드로 연결하여 영구 보관합니다.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-800 rounded-full hover:bg-amber-100/50"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex bg-[#F7F2E7] p-1 rounded-xl mb-6 border border-[#E5D7BE]">
          <button
            onClick={() => setActiveTab('guide')}
            className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'guide'
                ? 'bg-[#0F2B5C] text-amber-300 shadow-sm'
                : 'text-slate-700 hover:text-slate-950'
            }`}
          >
            📋 연동 가이드 (1~5단계)
          </button>
          <button
            onClick={() => setActiveTab('code')}
            className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'code'
                ? 'bg-[#0F2B5C] text-amber-300 shadow-sm'
                : 'text-slate-700 hover:text-slate-950'
            }`}
          >
            💻 Code.gs 원본 소스
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === 'guide' ? (
          <div className="space-y-4 mb-6">
            <div className="space-y-3 max-h-[260px] overflow-y-auto pr-2 text-xs">
              {GAS_GUIDE_STEPS.map((s) => (
                <div
                  key={s.step}
                  className="p-3.5 bg-white rounded-xl border border-[#EADFCB] flex items-start gap-3 shadow-sm"
                >
                  <span className="px-2 py-1 bg-[#0F2B5C] text-amber-300 font-black rounded-lg text-xs shrink-0">
                    Step {s.step}
                  </span>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm mb-0.5">
                      {s.title}
                    </h4>
                    <p className="text-slate-700 leading-relaxed font-medium">
                      {s.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between p-3.5 bg-amber-100/70 rounded-xl border border-amber-300 text-xs">
              <span className="text-amber-950 font-bold">
                구글 시트에 적용할 백엔드 코드 복사가 필요하신가요?
              </span>
              <button
                onClick={handleCopyCode}
                className="px-3.5 py-1.5 bg-[#0F2B5C] hover:bg-[#0A1C3B] text-amber-300 rounded-lg font-black flex items-center gap-1 shrink-0 border border-amber-400/40 shadow-sm"
              >
                {copiedCode ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedCode ? '복사 완료!' : 'Code.gs 복사'}</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-3 mb-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700">
                Google Apps Script (Code.gs) 소스코드
              </span>
              <button
                onClick={handleCopyCode}
                className="px-3 py-1 bg-[#0F2B5C] text-amber-300 text-xs font-bold rounded-lg flex items-center gap-1 border border-amber-400/40"
              >
                {copiedCode ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedCode ? '복사완료!' : '전체 코드 복사'}</span>
              </button>
            </div>
            <pre className="bg-[#081329] text-amber-300 p-4 rounded-xl text-xs font-mono max-h-[260px] overflow-auto leading-relaxed border border-amber-400/30">
              <code>{GAS_CODE_EXAMPLE}</code>
            </pre>
          </div>
        )}

        {/* Input & Test Section */}
        <div className="space-y-3 pt-3 border-t border-[#EADFCB]">
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1.5">
              구글 앱스 스크립트 웹 앱 URL (Web App Exec URL)
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="https://script.google.com/macros/s/.../exec"
                value={urlInput}
                onChange={(e) => {
                  setUrlInput(e.target.value);
                  if (testResult) setTestResult(null);
                }}
                className="flex-1 px-3.5 py-2.5 bg-white border border-[#DCD0B9] rounded-xl text-xs font-semibold text-slate-900 focus:ring-2 focus:ring-amber-500 focus:outline-none shadow-inner"
              />
              <button
                type="button"
                onClick={handleTestConnection}
                disabled={isTesting}
                className="px-4 py-2.5 bg-[#0F2B5C] hover:bg-[#0A1C3B] text-amber-300 border border-amber-400/40 rounded-xl text-xs font-black shrink-0 transition-colors flex items-center gap-1.5 disabled:opacity-50"
              >
                {isTesting ? (
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                )}
                <span>연동 테스트</span>
              </button>
            </div>
          </div>

          {/* Test feedback */}
          {testResult && (
            <div
              className={`p-3 rounded-xl text-xs font-bold flex items-center gap-2 ${
                testResult.success
                  ? 'bg-emerald-50 text-emerald-950 border border-emerald-300'
                  : 'bg-rose-50 text-rose-950 border border-rose-300'
              }`}
            >
              {testResult.success ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
              ) : (
                <AlertTriangle className="w-4 h-4 text-rose-700 shrink-0" />
              )}
              <span>{testResult.message}</span>
            </div>
          )}

          {/* Fallback Notice */}
          {!urlInput.trim() && (
            <div className="p-3 bg-amber-100/80 border border-amber-300 rounded-xl text-amber-950 text-xs font-bold flex items-center gap-2">
              <HardDrive className="w-4 h-4 text-amber-800 shrink-0" />
              <span>
                URL을 설정하지 않더라도 웹 브라우저 로컬 저장소(LocalStorage)에 독서 기록이 안전하게 보관됩니다.
              </span>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="mt-6 pt-3 flex items-center justify-end gap-2 border-t border-[#EADFCB]">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-bold text-slate-700 hover:bg-amber-100/50 rounded-xl"
          >
            취소
          </button>
          <button
            onClick={handleSaveUrl}
            className="px-6 py-2 bg-[#0F2B5C] hover:bg-[#0A1C3B] text-amber-300 border border-amber-400/40 text-xs font-black rounded-xl shadow-md transition-colors"
          >
            설정 저장하기
          </button>
        </div>
      </motion.div>
    </div>
  );
};

