import type { Catalog } from "../../types";

/** App shell: quit flow, save failures, toasts and dialog chrome. */
const catalog: Catalog = {
  quitReviewTitle: "검토 변경 내용을 저장하지 않고 종료할까요?",
  quitWritingTitle: "원고 변경 내용을 저장하지 않고 종료할까요?",
  quitSynopsisTitle: "줄거리 변경 내용을 저장하지 않고 종료할까요?",
  quitReviewMessage:
    "검토 내용을 저장할 수 없습니다. 계속 편집하면서 다시 저장하거나 복구용 사본을 내보내세요. 저장하지 않고 종료하면 저장되지 않은 검토, 본문, 줄거리 변경 내용이 모두 삭제됩니다.",
  quitWritingMessage:
    "일부 본문 또는 줄거리 변경 내용을 저장할 수 없습니다. 저장되지 않은 변경 내용을 버리고 종료하거나, 계속 편집하면서 다시 저장해 보세요.",
  quitSynopsisMessage:
    "일부 줄거리 변경 내용을 저장할 수 없습니다. 저장되지 않은 줄거리 변경 내용을 버리고 종료하거나, 계속 편집하면서 다시 저장해 보세요.",
  quitAndDiscard: "저장하지 않고 종료",
  keepEditing: "계속 편집",
  couldNotQuit: "종료할 수 없습니다: {error}",
  sceneUnavailable: "이 장면을 더 이상 사용할 수 없습니다.",
  proseUnsaved:
    "본문 변경 내용을 저장할 수 없습니다. 찾기 및 바꾸기에서 저장되지 않은 본문을 확인하세요.",
  synopsisUnsaved: "줄거리 변경 내용이 저장되지 않았습니다.",
  retryAllSynopsisSaves: "줄거리 모두 다시 저장",
  retrySaving: "다시 저장",
  savingShort: "저장 중…",
  dismissError: "오류 닫기",
  dismiss: "닫기",
  closeConfirmation: "확인 창 닫기",
};

export default catalog;
