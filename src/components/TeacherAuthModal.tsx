import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Lock, KeyRound, X, ShieldCheck, ArrowRight } from 'lucide-react';
import { getTeacherPassword } from '../utils/storage';

interface TeacherAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const TeacherAuthModal: React.FC<TeacherAuthModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [passwordInput, setPasswordInput] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const currentPw = getTeacherPassword();
    if (passwordInput.trim() === currentPw) {
      setErrorMsg('');
      setPasswordInput('');
      onSuccess();
    } else {
      setErrorMsg('비밀번호가 올바르지 않습니다. (기본 비밀번호: 1234)');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        className="bg-[#FFFDF9] rounded-3xl shadow-2xl border-2 border-[#EADFCB] max-w-md w-full p-6 relative overflow-hidden"
      >
        <div className="flex items-center justify-between pb-4 border-b border-[#EADFCB] mb-5">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-[#0F2B5C] text-amber-300 rounded-xl border border-blue-900 shadow-sm">
              <ShieldCheck className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <h3 className="text-lg font-black text-slate-900 font-serif">
                교사 전용 대시보드 인증
              </h3>
              <p className="text-xs text-slate-600 mt-0.5">
                학급 관리 권한 확인을 위해 관리자 비밀번호를 입력하세요.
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

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1.5">
              비밀번호 입력 <span className="text-xs font-normal text-slate-500">(초기 기본값: 1234)</span>
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-amber-800 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                placeholder="비밀번호 4자리 이상"
                value={passwordInput}
                onChange={(e) => {
                  setPasswordInput(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
                autoFocus
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#DCD0B9] rounded-xl text-sm font-bold text-slate-900 focus:ring-2 focus:ring-amber-500 focus:outline-none shadow-inner"
              />
            </div>
            {errorMsg && (
              <p className="text-xs font-bold text-rose-600 mt-1.5">{errorMsg}</p>
            )}
          </div>

          <div className="pt-2 flex items-center justify-end gap-2 border-t border-[#EADFCB]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-bold text-slate-700 hover:bg-amber-100/50 rounded-xl"
            >
              취소
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-[#0F2B5C] hover:bg-[#0A1C3B] text-amber-300 border border-amber-400/40 text-xs font-black rounded-xl shadow-md flex items-center gap-1.5"
            >
              <span>인증하기</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

