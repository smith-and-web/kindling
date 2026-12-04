import type { Catalog } from "../../types";

/** Settings dialog and its Appearance, Author, Keyboard and Project panes. */
const catalog: Catalog = {
  // --- Settings dialog: navigation and chrome ---
  "dialog.title": "설정",
  "dialog.closeLabel": "설정 닫기",
  "dialog.areasAria": "설정 항목",
  "dialog.groupPreferences": "환경설정",
  "dialog.groupProjects": "프로젝트",
  "dialog.sectionManuscript": "원고",
  "dialog.sectionReferenceLibrary": "참고 자료실",
  "dialog.areaAppearance": "외관 및 안내",
  "dialog.areaAuthor": "작가 및 연락처",
  "dialog.areaKeyboard": "키보드 단축키",
  "dialog.areaDetails": "프로젝트 정보",
  "dialog.areaReferences": "참고 자료 유형",
  "dialog.areaTags": "태그",
  "dialog.areaFields": "사용자 정의 필드",
  "dialog.discardSettings": "저장하지 않은 설정 변경 사항을 버릴까요?",
  "dialog.discardProjectSwitch":
    "다른 프로젝트로 전환하기 전에 이 프로젝트의 저장하지 않은 변경 사항을 버릴까요?",
  "dialog.keepEditing": "계속 편집",
  "dialog.discard": "변경 사항 버리기",
  "dialog.loadingProjects": "프로젝트를 불러오는 중…",
  "dialog.retryLoadProjects": "프로젝트 다시 불러오기",
  "dialog.noProjects": "쓸 수 있는 프로젝트가 없습니다.",
  "dialog.projectLabel": "프로젝트",
  "dialog.projectHelp": "이 프로젝트의 설정입니다. 열려 있는 원고는 그대로 유지됩니다.",
  "dialog.appliesToAll": "모든 프로젝트에 적용됩니다.",
  "dialog.noProjectsHelp":
    "아직 프로젝트가 없습니다. 프로젝트를 만들거나 가져온 뒤 설정할 수 있습니다.",
  "dialog.loadProjectsFailed": "프로젝트를 불러올 수 없습니다: {error}",

  // --- Appearance ---
  "appearance.lede":
    "kindling의 외관과 안내를 얼마나 표시할지 선택합니다. 변경 사항은 모든 프로젝트에 즉시 적용됩니다.",
  "appearance.title": "외관",
  "appearance.themeAria": "테마",
  "appearance.themeDark": "다크",
  "appearance.themeLight": "라이트",
  "appearance.themeSystem": "시스템",
  "appearance.systemHelp": "‘시스템’을 선택하면 운영체제의 외관 설정을 따릅니다.",
  "appearance.language": "언어",
  "appearance.languageSystem": "시스템 설정 따르기",
  "appearance.languageHelp":
    "‘시스템 설정 따르기’를 선택하면 운영체제의 언어를 따릅니다. 메뉴 언어도 함께 바뀝니다.",
  "appearance.guidance": "안내",
  "appearance.showTips": "안내 팁 표시",
  "appearance.tipsHelp":
    "사이드바, 장면 창, 참고 자료 창을 처음 열 때 팁이 나타납니다. 각 팁은 한 번만 표시됩니다.",
  "appearance.showTipsAgain": "팁 다시 표시",
  "appearance.takeTour": "둘러보기",
  "appearance.turnOnTips": "팁을 다시 보려면 안내 팁 표시를 켜세요.",
  "appearance.tipsReset": "각 영역을 다시 열면 팁이 다시 나타납니다.",

  // --- Author & contact ---
  "author.lede": "작가 정보와 연락처는 모든 프로젝트의 원고 표제지에 적용됩니다.",
  "author.loading": "작가 정보를 불러오는 중…",
  "author.infoTitle": "작가 정보",
  "author.nameLabel": "작가 이름",
  "author.namePlaceholder": "실명",
  "author.nameHelp":
    "표제지의 연락처 정보에 사용됩니다. 프로젝트마다 필명을 따로 지정할 수 있습니다.",
  "author.contactTitle": "연락처",
  "author.contactHelp": "원고 표제지에 넣을 선택 항목입니다. 거주 국가에 맞는 형식으로 입력하세요.",
  "author.address1": "주소 1",
  "author.address1Placeholder": "도로명 주소 또는 사서함",
  "author.address2": "주소 2",
  "author.address2Placeholder": "시/군/구, 시/도, 우편번호, 국가",
  "author.phone": "전화번호",
  "author.phonePlaceholder": "+82 10-1234-5678",
  "author.email": "이메일",
  "author.emailPlaceholder": "author@email.com",
  "author.saved": "작가 정보를 저장했습니다.",
  "author.save": "작가 정보 저장",
  "author.loadFailedTitle": "작가 정보를 불러올 수 없습니다",
  "author.loadFailedHelp":
    "설정 파일이 손상되었다면 작가 정보를 재설정해 저장과 내보내기를 복구하세요. 원본 파일은 복구용 사본으로 보관됩니다.",
  "author.retry": "작가 정보 다시 불러오기",
  "author.reset": "작가 정보 재설정",

  // --- Keyboard shortcuts ---
  "keyboard.lede":
    "단축키를 선택한 다음 새 키 조합을 누르세요. 변경 사항은 모든 프로젝트에 즉시 적용됩니다. Esc 키를 누르면 입력이 취소되고 Tab 키를 누르면 다음 항목으로 이동합니다.",
  "keyboard.systemHelp":
    "일반적인 텍스트 편집과 시스템 기능(복사, 붙여넣기, 실행 취소, Tab, Esc 등)은 기본 키를 그대로 사용합니다.",
  "keyboard.retryLoad": "단축키 다시 불러오기",
  "keyboard.filterLabel": "명령 필터",
  "keyboard.resetDefaults": "모두 기본값으로 재설정",
  "keyboard.loading": "단축키를 불러오는 중…",
  "keyboard.shortcutFor": "{label} 단축키",
  "keyboard.pressKeys": "키를 누르세요…",
  "keyboard.unassigned": "지정 안 됨",
  "keyboard.clearFor": "{label} 단축키 지우기",
  "keyboard.clear": "지우기",
  "keyboard.noMatches": "일치하는 명령이 없습니다.",
  "keyboard.saved": "키보드 단축키를 저장했습니다.",
  "keyboard.saveFailed": "키보드 단축키를 저장할 수 없습니다: {error}",
  "keyboard.invalidKey":
    "macOS에서는 Command 키, Windows/Linux에서는 Ctrl 키를 문자, 숫자, 문장 부호 키 또는 F1–F24 키와 함께 사용하세요.",

  // --- Project details ---
  "project.ledePrefix": "여기서 바꾼 내용은 ",
  "project.ledeSuffix": " 프로젝트에만 적용됩니다.",
  "project.tagChanges": "태그 변경 사항은 바로 저장됩니다.",
  "project.fieldChanges":
    "사용자 정의 필드 변경 사항은 바로 저장됩니다. 저장되어 사용 중인 참고 자료 유형의 필드만 표시됩니다.",
  "project.optional": "(선택 사항)",
  "project.penName": "필명",
  "project.penNamePlaceholder": "비워 두면 작가 이름을 사용합니다",
  "project.penNameHelp": "입력하면 표제지의 저자 표기에 작가 이름 대신 이 필명을 사용합니다.",
  "project.genre": "장르",
  "project.genrePlaceholder": "예: 로맨스 판타지, 무협, 미스터리",
  "project.genreHelp": "장르는 원고 표제지에 표시됩니다.",
  "project.description": "프로젝트 설명",
  "project.descriptionPlaceholder": "이 프로젝트에 대한 짧은 요약이나 메모",
  "project.dailyGoal": "일일 집필 목표",
  "project.loadDailyGoalFailed": "일일 목표를 불러올 수 없습니다: {error}",
  "project.dailyGoalHelp":
    "이 프로젝트에서 하루에 순수하게 늘어난 단어 수입니다. 0으로 설정하면 목표를 끕니다. 변경 사항은 오늘부터 적용되며 이전 연속 기록일은 원래 목표를 유지합니다.",
  "project.wordTarget": "목표 단어 수",
  "project.wordTargetPlaceholder": "예: 80000",
  "project.referencesHelp":
    "이 프로젝트의 참고 자료 창에 표시할 참고 자료 유형을 선택하세요. 유형을 꺼도 기존 항목은 유지됩니다.",
  "project.enableRefTypes": "사용자 정의 필드를 설정하려면 참고 자료 유형을 켜세요.",
  "project.saved": "프로젝트 변경 사항을 저장했습니다.",
  "project.save": "프로젝트 변경 사항 저장",
  "project.wordTargetInvalid": "목표 단어 수는 0 이상의 정수여야 합니다",
  "project.dailyGoalInvalid": "일일 목표는 0에서 1,000,000 사이의 정수여야 합니다",
  "project.disabledDraft":
    "이 참고 자료 유형을 끄기 전에 작성 중인 ‘{label}’ 사용자 정의 필드를 저장하거나 취소하세요.",
};

export default catalog;
