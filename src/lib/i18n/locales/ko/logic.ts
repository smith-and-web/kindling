import type { Catalog } from "../../types";

/** Copy produced outside components: stores, utils, import formats and command labels. */
const catalog: Catalog = {
  // --- UI store ---
  "ui.importing": "가져오는 중",
  "ui.startingImport": "가져오기를 시작하는 중…",
  "ui.importComplete": "가져오기가 완료됐습니다.",

  // --- Shortcut store and binding checks ---
  "shortcuts.loadFailed": "키보드 단축키를 불러올 수 없습니다: {error}",
  "shortcuts.updateFailed": "시스템 키보드 단축키를 업데이트할 수 없습니다: {error}",
  "shortcuts.reserved": "이 단축키는 기본 텍스트 편집이나 창 제어용으로 예약되어 있습니다.",
  "shortcuts.conflict":
    "‘{label}’ 명령에서 이미 사용 중입니다. 해당 단축키를 먼저 지우거나 변경하세요.",

  // --- Import helpers ---
  "import.selectScrivenerFolder": "Scrivener 프로젝트 폴더(.scriv) 선택",
  "import.scrivenerFolderOnly": "이름이 .scriv로 끝나는 폴더를 선택하세요.",
  "import.unknownType": "알 수 없는 가져오기 유형입니다: {type}",
  "import.failed": "가져오지 못했습니다: {error}",

  // --- Import formats ---
  "importFormat.plottr": "Plottr 파일",
  "importFormat.markdown": "Markdown 파일",
  "importFormat.ywriter": "yWriter 파일",
  "importFormat.longform": "Longform 색인",
  "importFormat.longformVault": "Longform 보관소",
  "importFormat.novelwriter": "novelWriter 프로젝트",
  "importFormat.scrivener": "Scrivener 프로젝트",

  // --- Reference types ---
  "referenceType.characters": "인물",
  "referenceType.locations": "장소",
  "referenceType.items": "아이템",
  "referenceType.objectives": "목표",
  "referenceType.organizations": "조직",
  "referenceType.timelines": "타임라인",
  "referenceType.custom": "노트",

  // --- Editorial review validation ---
  "editorial.unknownSource": "검토에 알 수 없는 원고 출처가 들어 있습니다.",
  "editorial.paragraphFormatting": "검토에 지원되지 않는 문단 서식이 들어 있습니다.",
  "editorial.unsupportedLink": "검토에 지원되지 않는 링크가 들어 있습니다.",
  "editorial.outsidePassage": "검토 의견 주석이 가리키는 구절이 이 원고에 없습니다.",
  "editorial.mismatchedPassage": "검토 의견 주석이 원래 구절과 일치하지 않습니다.",
  "editorial.invalidAnchor": "메모의 구절 위치가 올바르지 않습니다.",
  "editorial.noSources": "검토에 원고 출처가 없습니다.",
  "editorial.reorderSources":
    "이렇게 편집하면 원고 출처의 순서가 바뀝니다. 대신 구절을 텍스트로 복사하세요.",
  "editorial.lostSource": "원고 문단의 출처 정보가 사라졌습니다. 계속하기 전에 검토를 다시 여세요.",
  "editorial.noCurrentPassages":
    "이 검토에는 현재 원고의 구절이 없습니다. 검토 의견을 적용하기 전에 장면을 복원하세요.",
  "editorial.passageChanged":
    "이 구절이 변경되었습니다. 원래 본문, 현재 본문, 제안된 본문을 비교한 다음 변경 사항을 적용할 위치를 선택하세요.",
  "editorial.overlap": "수정 제안이 서로 겹칩니다. 하나씩 확인하고 수락하세요.",
  "editorial.selectPassage": "원고 안에서 구절을 선택하세요.",

  // --- Prose save queue ---
  "proseSaves.draftsChanged": "저장되지 않은 본문이 변경되었습니다. 버리기 전에 다시 불러오세요.",
  "proseSaves.flushFailed":
    "최신 본문을 저장할 수 없습니다. {errors} 다시 저장하거나 찾기 및 바꾸기에서 저장되지 않은 본문을 확인하세요.",
  "proseFlush.message":
    "{action} 전에 저장되지 않은 본문을 저장하거나 복구하세요. 찾기 및 바꾸기에서 저장되지 않은 본문을 확인하세요.",
  "proseFlush.action.exporting": "내보내기",
  "proseFlush.action.syncing": "동기화",

  // --- Editorial recovery and re-anchoring ---
  "editorialSaves.recoveredMismatch":
    "복구된 검토의 원고가 현재 원고와 다릅니다. 이 창을 닫지 말고 복구용 사본을 내보내세요.",
  "localEditorial.reanchor":
    "저장된 주석의 위치를 다시 지정하려면 이 장면의 원래 본문에서 구절을 선택하세요.",

  // --- Review suggestions ---
  "revisions.suggestionClosed": "더 이상 열려 있지 않은 수정 제안입니다.",
  "revisions.proseChanged":
    "본문이 변경되었습니다. 수락하기 전에 오래된 수정 제안의 위치를 다시 지정하세요.",
  "revisions.overlap": "수정 제안이 서로 겹칩니다. 하나씩 확인하고 수락하세요.",

  // --- Utility errors ---
  "referenceCopy.failed": "참고 자료를 복사할 수 없습니다. 다시 시도하세요.",
  "synopsisSaves.changed": "줄거리 초안이 변경되었습니다. 버리기 전에 최신 변경 내용을 확인하세요.",
  "exportPrototype.nameRequired": "저장하기 전에 이 프로필의 이름을 입력하세요.",
  "exportPrototype.startNumberInteger": "장 시작 번호는 정수여야 합니다.",
  "exportPrototype.unsupportedFormat": "저장된 프로토타입 프로필의 형식이 지원되지 않습니다.",
  "exportPrototype.invalidProfile": "저장된 프로토타입 프로필이 올바르지 않습니다.",
  "exportPrototype.unsupportedOption": "저장된 프로토타입 옵션이 지원되지 않습니다.",
  "exportPrototype.duplicateIds": "저장된 프로토타입 프로필에 중복된 ID가 있습니다.",
  "exportPrototype.fontSize": "글꼴 크기",
  "exportPrototype.lineSpacing": "줄 간격",
  "exportPrototype.paragraphSpacing": "문단 간격",
  "exportPrototype.indent": "첫 줄 들여쓰기",
  "exportPrototype.margin": "여백",
  "exportPrototype.startNumber": "장 시작 번호",
  "exportPrototype.rangeError": "{label} 값은 {min}에서 {max} 사이여야 합니다.",

  // --- Command categories ---
  "commandCategory.File": "파일",
  "commandCategory.View": "보기",
  "commandCategory.Edit": "편집",
  "commandCategory.Help": "도움말",
  "commandCategory.Project": "프로젝트",
  "commandCategory.Editor": "편집기",

  // --- Command labels (mirror shortcutDefinitions.json) ---
  "command.editorial_open.label": "검토본 또는 검토 의견 파일 열기",
  "command.editorial_project.label": "원고 검토 및 패키지",
  "command.find.label": "장면에서 찾기",
  "command.find_replace.label": "찾기 및 바꾸기",
  "command.find_project.label": "프로젝트에서 찾기 및 바꾸기",
  "command.export.label": "프로젝트 내보내기",
  "command.close_project.label": "프로젝트 닫기",
  "command.quit.label": "kindling 종료",
  "command.import_plottr.label": "Plottr 가져오기(.pltr)",
  "command.import_markdown.label": "Markdown 가져오기(.md)",
  "command.import_longform.label": "Longform 가져오기",
  "command.import_ywriter.label": "yWriter 7 가져오기(.yw7)",
  "command.import_scrivener.label": "Scrivener 3 가져오기(.scriv)",
  "command.import_novelwriter.label": "novelWriter 가져오기",
  "command.sync.label": "원본에서 동기화",
  "command.toggle_sidebar.label": "사이드바 보기/가리기",
  "command.toggle_references.label": "참고 자료 창 보기/가리기",
  "command.toggle_discovery_notes.label": "집필 메모 보기/가리기",
  "command.toggle_editor_mode.label": "대목/페이지 보기 전환",
  "command.detect_references.label": "장면에서 참고 자료 감지",
  "command.detect_all_references.label": "모든 장면에서 참고 자료 감지",
  "command.about.label": "kindling 정보",
  "command.quick_start.label": "빠른 시작 안내서",
  "command.settings.label": "설정",
  "command.new_project.label": "새 프로젝트",
  "command.command_palette.label": "명령창",
  "command.send_feedback.label": "피드백 보내기",
  "command.editorial_comment.label": "검토 메모 추가",
  "command.bold.label": "굵게",
  "command.italic.label": "기울임꼴",
  "command.underline.label": "밑줄",
  "command.strike.label": "취소선",
  "command.code.label": "고정폭",
  "command.blockquote.label": "인용구",
  "command.align_left.label": "왼쪽 정렬",
  "command.align_center.label": "가운데 정렬",
  "command.align_right.label": "오른쪽 정렬",
  "command.align_justify.label": "양쪽 정렬",
};

export default catalog;
