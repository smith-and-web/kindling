//! Localised copy for the sample project. The English strings in `sample_project.rs` and
//! `sample_revisions.rs` are the keys; a locale without a table, or a string missing from
//! it, keeps the English.
use std::{collections::HashMap, sync::LazyLock};

static KO: LazyLock<HashMap<String, String>> = LazyLock::new(|| {
    serde_json::from_str(include_str!("sample_ko.json")).expect("sample_ko.json is valid")
});

#[derive(Clone, Copy, PartialEq, Eq, Debug)]
pub enum SampleCopy {
    English,
    Korean,
}

impl SampleCopy {
    pub fn for_locale(locale: &str) -> Self {
        if locale == "ko" {
            Self::Korean
        } else {
            Self::English
        }
    }

    pub fn t(self, en: &str) -> String {
        match self {
            Self::English => en.to_string(),
            Self::Korean => KO.get(en).cloned().unwrap_or_else(|| en.to_string()),
        }
    }
}

/// ProseMirror position of `quote` in the first paragraph of `html`: 1 plus the UTF-16 length
/// of the paragraph text before it. Inline marks (`<em>`, `<strong>`) take no positions.
pub fn locate(html: &str, quote: &str) -> Option<usize> {
    let start = html.find("<p>")? + 3;
    let end = html[start..].find("</p>").map_or(html.len(), |i| start + i);
    let mut text = String::new();
    let mut in_tag = false;
    for ch in html[start..end].chars() {
        match ch {
            '<' => in_tag = true,
            '>' => in_tag = false,
            _ if !in_tag => text.push(ch),
            _ => {}
        }
    }
    let at = text.find(quote)?;
    Some(1 + text[..at].encode_utf16().count())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn locate_skips_marks_and_counts_utf16() {
        assert_eq!(
            locate("<p>The <em>lighthouse</em> keeper</p>", "keeper"),
            Some(16)
        );
        assert_eq!(locate("<p>등대지기의 딸</p>", "딸"), Some(7));
        assert_eq!(locate("<p>abc</p>", ""), Some(1));
        assert_eq!(locate("<p>abc</p><p>xyz</p>", "xyz"), None);
    }

    #[test]
    fn english_is_untouched_and_unknown_korean_falls_back() {
        assert_eq!(SampleCopy::English.t("Low Tide"), "Low Tide");
        assert_eq!(SampleCopy::Korean.t("no such string"), "no such string");
        assert_eq!(SampleCopy::for_locale("fr"), SampleCopy::English);
    }
}
