# Interface glossary

Core writing terms and how each locale translates them. Use these renderings everywhere in a
locale's catalog so the same idea always reads the same way. When adding a language, add a column
and fill it before translating the catalogs.

The zh-CN column is taken from the shipped catalogs in `src/lib/i18n/locales/zh-CN/`.
The pt-BR column is taken from the shipped catalogs in `src/lib/i18n/locales/pt-BR/`.
The ru column is taken from the shipped catalogs in `src/lib/i18n/locales/ru/`.
The es column follows the terms in `src/lib/i18n/locales/es/`; "beat" (tiempo) and "feedback"
(left in English) are still open for the reviewer.
The de column follows the terms in `src/lib/i18n/locales/de/`; "Beat" is preferred over
"Handlungsschritt" following German screenwriting usage, pending native review (AC-4).
The fr column follows the terms in `src/lib/i18n/locales/fr/`; "temps fort" is preferred over
the borrowed "beat" following French storytelling usage, and "fiche" is used for "reference"
following French writing-tool conventions; both are pending native review (AC-4).

| Term             | Meaning in kindling                                                  | en               | zh-CN | pt-BR             | es                 | ru                    | de              | fr                   | ko          |
| ---------------- | -------------------------------------------------------------------- | ---------------- | ----- | ----------------- | ------------------ | --------------------- | --------------- | -------------------- | ----------- |
| beat             | A single story point inside a scene, imported from the outline       | beat             | 节拍  | beat              | tiempo             | бит                   | Beat            | temps fort           | 대목        |
| scene            | The unit of prose; holds beats, a synopsis and the draft text        | scene            | 场景  | cena              | escena             | сцена                 | Szene           | scène                | 장면        |
| chapter          | A group of scenes (called a sequence in screenplay projects)         | chapter          | 章    | capítulo          | capítulo           | глава                 | Kapitel         | chapitre             | 장          |
| part             | A group of chapters (called an act in screenplay projects)           | part             | 部    | parte             | parte              | часть                 | Teil            | partie               | 부          |
| act              | Screenplay name for a part                                           | act              | 幕    | ato               | acto               | акт                   | Akt             | acte                 | 막          |
| sequence         | Screenplay name for a chapter                                        | sequence         | 序列  | sequência         | secuencia          | секвенция             | Sequenz         | séquence             | 장면 묶음   |
| outline          | The plan imported from Plottr, Scrivener and the like                | outline          | 大纲  | estrutura         | esquema            | структура             | Gliederung      | plan                 | 개요        |
| synopsis         | A short summary of a scene or chapter                                | synopsis         | 梗概  | sinopse           | sinopsis           | краткое содержание    | Zusammenfassung | synopsis             | 줄거리      |
| manuscript       | The whole draft as a reader or editor sees it                        | manuscript       | 稿件  | manuscrito        | manuscrito         | рукопись              | Manuskript      | manuscrit            | 원고        |
| prose            | The written text of a scene                                          | prose            | 正文  | prosa             | prosa              | проза                 | Text            | texte                | 본문        |
| reference        | A character, location or other note linked to scenes                 | reference        | 引用  | referência        | referencia         | ссылка                | Referenz        | fiche                | 참고 자료   |
| snapshot         | A saved copy of the whole project that can be restored               | snapshot         | 快照  | instantâneo       | instantánea        | снимок                | Schnappschuss   | instantané           | 복원용 사본 |
| revision         | A saved version of a scene's prose                                   | revision         | 修订  | revisão           | revisión           | версия                | Version         | version              | 저장본      |
| draft            | A scene status, and the automatic saved versions in revision history | draft            | 草稿  | rascunho          | borrador           | черновик              | Entwurf         | brouillon            | 초고        |
| editorial review | Reading the manuscript and leaving suggestions and comments          | editorial review | 审阅  | revisão editorial | revisión editorial | редакционная рецензия | Lektorat        | relecture éditoriale | 검토        |
| feedback         | Suggestions and comments from a review, shared as a file             | feedback         | 反馈  | feedback          | feedback           | обратная связь        | Rückmeldung     | retours              | 검토 의견   |

The ko column prefers native Korean words over transliterated English, chosen by a native-speaking
novelist: 대목 for beat, 장면 묶음 for sequence, 줄거리 for synopsis, 복원용 사본 for snapshot and
검토 의견 for review feedback; 원고 as publishers use it, and 참고 자료 for references so they never
collide with the app's 설정 (Settings). "Send feedback" to the kindling team keeps 피드백, because
it is not review feedback.

### Korean (ko) conventions

- **Tone.** Messages and help text use 합니다체 (`프로젝트를 열 수 없습니다.`); questions in dialogs use
  `~할까요?`; requests use `~하세요`. Buttons, menu items and labels are bare nouns or noun phrases
  (`저장`, `내보내기`, `새 프로젝트`), never `~하기`/`~합니다` unless the English is a sentence.
- **Drafts.** 초고 is only the scene status (First Draft). Saved versions in draft history are
  저장본 and the panel is 원고 기록; unsaved edits held by Find and Replace are 저장되지 않은 본문.
- **UI words** follow macOS/Windows Korean: 설정, 취소, 확인, 닫기, 삭제, 이름 변경, 가져오기,
  내보내기, 실행 취소, 다시 실행, 찾기, 바꾸기, 모두 바꾸기, 보관(archive), 복원, 템플릿, 태그,
  미리보기, 단축키, 창(window and panel), 탭, 사이드바, 명령창(command palette), 색인(index),
  묶음 파일(bundle). The product name stays lowercase kindling.
- **Publishing terms.** 표제지(title page), 판권면(copyright page), 헌사(dedication), 제사(epigraph),
  목차, 머리말(preface), 서문(foreword), 프롤로그, 에필로그, 작가의 말(afterword/author's note),
  감사의 글, 앞붙이/뒷붙이(front/back matter), 표준 원고 형식(standard manuscript format), 쪽 번호,
  머리글/바닥글, 각주, 교정(proofreading), 퇴고(revising), 탈고(finished draft).
- **Screenplay terms.** 각본(screenplay), 대본(script for drama/stage), 장면 표제(scene heading),
  지문(action), 인물명(character cue), 대사(dialogue), 괄호 지문(parenthetical), 전환(transition),
  로그라인, 트리트먼트.
- **Editorial terms.** 수정 제안(suggestion), 메모(comment, as in Word), 변경 내용 추적, 수락/거부,
  검토자(reviewer), 해결됨(resolved).
- **Story terms.** 인물(character), 장소(location), 시점(POV), 주인공, 플롯, 복선, 세계관, 설정집.
- **Counts.** "word" stays 단어 because Kindling counts words; don't relabel it 글자 (characters).
  Counted nouns use `.other` only and a space before the counter noun: `{count}개 장면` is wrong,
  `장면 {count}개` is right (counter after the number, noun first).
- **Particles after placeholders.** Never attach 은/는, 이/가, 을/를, 와/과, (으)로 directly to a
  `{placeholder}` whose final consonant is unknown. Put a fixed noun after it (`‘{name}’ 프로젝트를`)
  or use the both-forms spelling only as a last resort (`{name}(을)를`).
- **Punctuation.** Keep `…` and `{placeholders}` exactly; quote titles with ‘ ’ or “ ” like the
  English; no full stop on buttons, labels or titles; keep English product, format and file names
  (Scrivener, Plottr, Fountain, DOCX, EPUB, Markdown, Longform, Obsidian) untranslated.

## Known inconsistencies

These shipped zh-CN strings disagree with the table above and should be aligned in a later change:

- **manuscript**: `settings.dialog.sectionManuscript` uses 文稿; the editorial workspace uses 稿件.
- **sequence**: `editor.scenePanel.sequence` uses 场次; the sidebar and counts use 序列.
- **revision**: `editor.scenePanel.revisions` reads 修订历史 (revision history), which is fine as a
  panel title; counted revisions should use 修订.
