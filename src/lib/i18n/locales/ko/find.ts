import type { Catalog } from "../../types";

/** Find and Replace dialog. */
const catalog: Catalog = {
  "findReplaceDialog.title": "찾기 및 바꾸기",
  "findReplaceDialog.find": "찾기",
  "findReplaceDialog.previousMatch": "이전 항목(Shift+Enter)",
  "findReplaceDialog.previous": "이전",
  "findReplaceDialog.nextMatch": "다음 항목(Enter)",
  "findReplaceDialog.next": "다음",
  "findReplaceDialog.loadingProse": "본문 불러오는 중…",
  "findReplaceDialog.enterQuery": "찾을 텍스트를 입력하세요.",
  "findReplaceDialog.searchIn": "검색 범위",
  "findReplaceDialog.currentScene": "현재 장면",
  "findReplaceDialog.entireProject": "프로젝트 전체",
  "findReplaceDialog.matchCase": "대소문자 구분",
  "findReplaceDialog.wholeWords": "단어 단위로",
  "findReplaceDialog.replace": "바꾸기",
  "findReplaceDialog.replaceWith": "바꿀 내용",
  "findReplaceDialog.scopeHelp":
    "‘확정’ 장면의 보이는 본문에서 검색합니다. ‘유동’ 및 ‘미정’ 장면과 보관된 장면은 제외됩니다. 잠긴 장면은 검색할 수 있지만 바꿀 수는 없습니다.",
  "findReplaceDialog.position": "{current}/{total}",
  "findReplaceDialog.locked": " · 잠김",
  "findReplaceDialog.unsavedDraft": " · 저장되지 않은 본문",
  "findReplaceDialog.openScene": "장면 열기",
  "findReplaceDialog.noMoreMatches":
    "더 이상 일치하는 항목이 없습니다. ‘다음’ 또는 ‘이전’으로 계속 찾으세요.",
  "findReplaceDialog.noMatches": "일치하는 항목이 없습니다.",
  "findReplaceDialog.confirmReplaceAll": "모두 바꾸기 확인",
  "findReplaceDialog.retryLoading": "다시 불러오기",
  "findReplaceDialog.retrySavingDrafts": "본문 다시 저장",
  "findReplaceDialog.draftsHelp":
    "저장되지 않은 본문은 프로젝트를 닫은 뒤에도 앱을 종료하기 전까지 보관됩니다. 잠겼거나 없는 문서, 알 수 없는 저장 오류는 자동으로 다시 시도하지 않으며 다른 장면을 막지 않습니다. 저장 오류를 해결한 뒤 다시 시도하거나, 폐기하기 전에 본문을 복사해 둘 수 있습니다. 저장되지 않은 본문이 있는 문서의 일치 항목은 바꿀 수 없습니다.",
  "findReplaceDialog.unsavedScene": "저장되지 않은 장면 {index}",
  "findReplaceDialog.unsavedBeat": "저장되지 않은 대목 {index}",
  "findReplaceDialog.draftText": "본문 텍스트(선택해서 복사)",
  "findReplaceDialog.discardQuestion":
    "저장되지 않은 본문을 폐기할까요? 변경 내용이 사라집니다. 남겨 둘 텍스트는 먼저 복사하세요.",
  "findReplaceDialog.confirmDiscardDrafts": "본문 폐기 확인",
  "findReplaceDialog.keepDrafts": "본문 유지",
  "findReplaceDialog.discardDrafts": "저장되지 않은 본문 폐기…",
  "findReplaceDialog.undoReplacement": "바꾸기 실행 취소",
  "findReplaceDialog.replaceAll": "모두 바꾸기",
  "findReplaceDialog.replaceMatch": "이 항목 바꾸기",
  "findReplaceDialog.replacementUndone": "바꾸기를 취소했습니다.",
  "findReplaceDialog.replacementSaved": "바꾼 내용을 저장했습니다.",
  "findReplaceDialog.noChangesNeeded": "바꿀 내용이 없습니다.",
  "findReplaceDialog.confirmReplaceProject.other":
    "프로젝트 전체에서 일치하는 항목 {count}개를 바꿀까요?",
  "findReplaceDialog.confirmReplaceScene.other":
    "현재 장면에서 일치하는 항목 {count}개를 바꿀까요?",
  "findReplaceDialog.confirmSkipped.other":
    "잠겼거나 저장되지 않은 일치 항목 {count}개는 건너뜁니다.",
};

export default catalog;
