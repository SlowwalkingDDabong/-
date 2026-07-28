export const GAS_CODE_EXAMPLE = `/**
 * [우리반 전자 독서기록장 - 구글 앱스 스크립트 백엔드 스크립트 Code.gs]
 * 
 * 구글 시트에 도서 기록을 자동 저장하고 웹앱에 데이터를 제공합니다.
 */

function doGet(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = sheet.getDataRange().getValues();
    
    if (data.length <= 1) {
      return responseJSON({ status: "success", data: [] });
    }
    
    var records = [];
    for (var i = 1; i < data.length; i++) {
      var row = data[i];
      if (!row[0] && !row[5]) continue; // 빈 행 제외
      
      records.push({
        id: String(row[0] || ("rec_" + i)),
        createdAt: row[1] ? String(row[1]) : "",
        grade: Number(row[2]) || 1,
        classNum: Number(row[3]) || 1,
        studentName: String(row[4] || ""),
        bookTitle: String(row[5] || ""),
        author: String(row[6] || ""),
        publisher: String(row[7] || ""),
        summary: String(row[8] || ""),
        thoughts: String(row[9] || ""),
        rating: Number(row[10]) || 5
      });
    }
    
    return responseJSON({ status: "success", data: records });
  } catch (err) {
    return responseJSON({ status: "error", message: err.toString() });
  }
}

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // 시트가 비어있다면 헤더 추가
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "ID", "작성일시", "학년", "반", "이름", "도서명", "지은이", "출판사", "줄거리", "소감", "별점"
      ]);
      sheet.getRange(1, 1, 1, 11).setFontWeight("bold").setBackground("#e2e8f0");
    }
    
    var body = {};
    if (e && e.postData && e.postData.contents) {
      try {
        body = JSON.parse(e.postData.contents);
      } catch (jsonErr) {
        body = e.parameter || {};
      }
    } else if (e && e.parameter) {
      body = e.parameter;
    }
    
    var id = body.id || ("rec_" + new Date().getTime());
    var createdAt = body.createdAt || new Date().toISOString().slice(0, 10);
    var grade = body.grade || 1;
    var classNum = body.classNum || 1;
    var studentName = body.studentName || "";
    var bookTitle = body.bookTitle || "";
    var author = body.author || "";
    var publisher = body.publisher || "";
    var summary = body.summary || "";
    var thoughts = body.thoughts || "";
    var rating = body.rating || 5;
    
    sheet.appendRow([
      id, createdAt, grade, classNum, studentName, bookTitle, author, publisher, summary, thoughts, rating
    ]);
    
    return responseJSON({
      status: "success",
      message: "독서 기록이 구글 시트에 성공적으로 저장되었습니다.",
      id: id
    });
  } catch (err) {
    return responseJSON({ status: "error", message: err.toString() });
  }
}

function responseJSON(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
`;

export const GAS_GUIDE_STEPS = [
  {
    step: 1,
    title: '구글 시트(Google Sheets) 생성',
    description: '구글 드라이브에서 새 구글 스프레드시트(Google Sheets)를 생성합니다.',
  },
  {
    step: 2,
    title: 'Apps Script 편집기 열기',
    description: '상단 메뉴 [확장 프로그램] > [Apps Script]를 클릭합니다.',
  },
  {
    step: 3,
    title: 'Code.gs 코드 붙여넣기',
    description: '기존 코드를 지우고 오른쪽의 "Code.gs 코드 복사" 버튼을 눌러 코드를 붙여넣고 저장(Ctrl+S)합니다.',
  },
  {
    step: 4,
    title: '웹 앱으로 배포하기',
    description: '우측 상단 [배포] > [새 배포] 클릭 → 톱니바퀴 아이콘 클릭 후 [웹 앱] 선택 → 액세스 권한을 "모든 사용자(Anyone)"로 설정 후 [배포] 클릭!',
  },
  {
    step: 5,
    title: '배포 URL 입력 및 저장',
    description: '생성된 웹 앱 URL(https://script.google.com/macros/s/.../exec)을 아래 입력창에 넣고 저장하면 실시간 동기화가 설정됩니다.',
  },
];
