import { ReadingRecord } from '../types';
import { INITIAL_SAMPLE_RECORDS } from '../data/sampleRecords';

const STORAGE_KEY_RECORDS = 'class_reading_records_v2';
const STORAGE_KEY_GAS_URL = 'class_reading_gas_url';
const STORAGE_KEY_TEACHER_PW = 'class_reading_teacher_pw';

/**
 * 로컬스토리지에서 독서 기록을 조회합니다.
 */
export function getStoredRecords(): ReadingRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_RECORDS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY_RECORDS, JSON.stringify(INITIAL_SAMPLE_RECORDS));
      return INITIAL_SAMPLE_RECORDS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_SAMPLE_RECORDS;
  } catch (err) {
    console.error('Failed to load local reading records:', err);
    return INITIAL_SAMPLE_RECORDS;
  }
}

/**
 * 로컬스토리지 및 구글 앱스 스크립트(GAS)로 독서 기록을 저합니다.
 */
export async function saveRecordToStorage(record: ReadingRecord, gasUrl?: string): Promise<{ success: boolean; syncedWithGas: boolean }> {
  try {
    const currentRecords = getStoredRecords();
    const updated = [record, ...currentRecords.filter(r => r.id !== record.id)];
    localStorage.setItem(STORAGE_KEY_RECORDS, JSON.stringify(updated));

    const targetUrl = gasUrl || getGasUrl();
    let syncedWithGas = false;

    if (targetUrl && targetUrl.trim().startsWith('http')) {
      try {
        // GAS doPost call with no-cors or JSON
        await fetch(targetUrl.trim(), {
          method: 'POST',
          headers: {
            'Content-Type': 'text/plain;charset=utf-8',
          },
          body: JSON.stringify(record),
          mode: 'no-cors'
        });
        syncedWithGas = true;
      } catch (gasErr) {
        console.warn('GAS Sync warning (saved locally):', gasErr);
      }
    }

    return { success: true, syncedWithGas };
  } catch (err) {
    console.error('Error saving record:', err);
    return { success: false, syncedWithGas: false };
  }
}

/**
 * 선택한 독서 기록을 삭제합니다.
 */
export function deleteRecordFromStorage(id: string): ReadingRecord[] {
  const records = getStoredRecords();
  const updated = records.filter(r => r.id !== id);
  localStorage.setItem(STORAGE_KEY_RECORDS, JSON.stringify(updated));
  return updated;
}

/**
 * 구글 앱스 스크립트(GAS) URL 관리
 */
export function getGasUrl(): string {
  return localStorage.getItem(STORAGE_KEY_GAS_URL) || '';
}

export function setGasUrl(url: string): void {
  localStorage.setItem(STORAGE_KEY_GAS_URL, url.trim());
}

/**
 * 구글 시트(GAS)에서 데이터 동기화 가져오기
 */
export async function fetchRecordsFromGas(url: string): Promise<{ success: boolean; records?: ReadingRecord[]; error?: string }> {
  if (!url || !url.trim().startsWith('http')) {
    return { success: false, error: '유효한 구글 앱스 스크립트 URL이 아닙니다.' };
  }

  try {
    const response = await fetch(url.trim());
    if (!response.ok) {
      throw new Error(`HTTP 오류 (${response.status})`);
    }
    const result = await response.json();
    if (result && result.status === 'success' && Array.isArray(result.data)) {
      // 로컬 스토리지 데이터 업데이트
      localStorage.setItem(STORAGE_KEY_RECORDS, JSON.stringify(result.data));
      return { success: true, records: result.data };
    } else {
      return { success: false, error: result.message || '데이터 형식 오류가 발생했습니다.' };
    }
  } catch (err: any) {
    console.error('GAS Fetch Error:', err);
    return { success: false, error: err.message || '구글 시트 연동 중 오류가 발생했습니다.' };
  }
}

/**
 * 교사 비밀번호 관리
 */
export function getTeacherPassword(): string {
  return localStorage.getItem(STORAGE_KEY_TEACHER_PW) || '1234';
}

export function setTeacherPassword(password: string): void {
  localStorage.setItem(STORAGE_KEY_TEACHER_PW, password);
}

/**
 * CSV 다운로드 (엑셀 한글 깨짐 방지 UTF-8 BOM 적용)
 */
export function exportRecordsToCSV(records: ReadingRecord[]): void {
  const headers = ['ID', '작성일시', '학년', '반', '학생이름', '도서명', '지은이', '출판사', '줄거리', '소감', '별점'];
  
  const rows = records.map(r => [
    `"${r.id}"`,
    `"${r.createdAt}"`,
    `"${r.grade}학년"`,
    `"${r.classNum}반"`,
    `"${r.studentName}"`,
    `"${r.bookTitle.replace(/"/g, '""')}"`,
    `"${r.author.replace(/"/g, '""')}"`,
    `"${r.publisher.replace(/"/g, '""')}"`,
    `"${(r.summary || '').replace(/"/g, '""')}"`,
    `"${(r.thoughts || '').replace(/"/g, '""')}"`,
    `"${r.rating || 5}점"`
  ]);

  const csvContent = '\uFEFF' + [headers.join(','), ...rows.map(row => row.join(','))].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `독서기록장_데이터_${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
