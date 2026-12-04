import type { Catalog } from "../../types";

/** Counted nouns. Korean uses one plural category (`.other`): noun first, then the number and counter. */
const catalog: Catalog = {
  "beat.other": "대목 {count}개",
  "chapter.other": "장 {count}개",
  "match.other": "일치 항목 {count}개",
  "reference.other": "참고 자료 {count}개",
  "scene.other": "장면 {count}개",
  "sequence.other": "장면 묶음 {count}개",
};

export default catalog;
