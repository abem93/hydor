use serde_json::{json, Value};
use std::path::Path;
pub const DEFAULT: &str = "CommandOrControl+Shift+Space";
const MODS: [&str; 7] = [
    "CommandOrControl",
    "Command",
    "Control",
    "Alt",
    "AltGr",
    "Shift",
    "Super",
];
pub fn accelerator(value: &str) -> Option<String> {
    if value.len() > 60 || value.trim().is_empty() {
        return None;
    }
    let mut parts: Vec<_> = value.trim().split('+').map(str::trim).collect();
    if value.trim().ends_with("++") {
        parts.truncate(parts.len() - 2);
        parts.push("Plus");
    }
    let mut mods = std::collections::BTreeSet::new();
    let mut key = None;
    for part in parts {
        let low = part.to_ascii_lowercase();
        let modifier = match low.as_str() {
            "commandorcontrol" | "cmdorctrl" => Some(MODS[0]),
            "command" | "cmd" => Some(MODS[1]),
            "control" | "ctrl" => Some(MODS[2]),
            "alt" | "option" => Some(MODS[3]),
            "altgr" => Some(MODS[4]),
            "shift" => Some(MODS[5]),
            "super" | "meta" | "win" => Some(MODS[6]),
            _ => None,
        };
        if let Some(m) = modifier {
            mods.insert(m);
            continue;
        }
        if key.is_some() {
            return None;
        }
        let named = match low.as_str() {
            "space" => "Space",
            "tab" => "Tab",
            "backspace" => "Backspace",
            "delete" | "del" => "Delete",
            "insert" => "Insert",
            "return" | "enter" => "Return",
            "up" => "Up",
            "down" => "Down",
            "left" => "Left",
            "right" => "Right",
            "home" => "Home",
            "end" => "End",
            "pageup" => "PageUp",
            "pagedown" => "PageDown",
            "plus" => "Plus",
            _ => "",
        };
        key = if !named.is_empty() {
            Some(named.to_owned())
        } else if part.len() == 1
            && (part.as_bytes()[0].is_ascii_alphanumeric() || "`-=[]\\;',./".contains(part))
        {
            Some(part.to_ascii_uppercase())
        } else if low.strip_prefix('f').is_some_and(|n| {
            n.parse::<u8>().is_ok_and(|n| n >= 1 && n <= 24)
                && format!("f{}", n.parse::<u8>().unwrap()) == low
        }) {
            Some(part.to_ascii_uppercase())
        } else {
            return None;
        };
    }
    let key = key?;
    if !mods.iter().any(|m| *m != "Shift") {
        return None;
    }
    if mods.contains(MODS[0]) {
        mods.remove(MODS[1]);
        mods.remove(MODS[2]);
    }
    let mut parts: Vec<String> = MODS
        .iter()
        .filter(|m| mods.contains(**m))
        .map(|m| m.to_string())
        .collect();
    parts.push(key);
    Some(parts.join("+"))
}
pub fn setting(value: &str) -> String {
    if value == "off" {
        "off".into()
    } else {
        accelerator(value).unwrap_or_else(|| DEFAULT.into())
    }
}
pub fn display(value: &str) -> String {
    let Some(value) = accelerator(value) else {
        return String::new();
    };
    let mut parts: Vec<_> = value.split('+').collect();
    let key = parts.pop().unwrap();
    let mut shown = String::new();
    for (name, symbol) in [
        ("Control", "⌃"),
        ("Alt", "⌥"),
        ("AltGr", "⌥"),
        ("Shift", "⇧"),
        ("CommandOrControl", "⌘"),
        ("Command", "⌘"),
        ("Super", "⌘"),
    ] {
        if parts.contains(&name) {
            shown.push_str(symbol);
        }
    }
    shown.push_str(match key {
        "Return" => "↩",
        "Up" => "↑",
        "Down" => "↓",
        "Left" => "←",
        "Right" => "→",
        "Tab" => "⇥",
        "Backspace" => "⌫",
        "Delete" => "⌦",
        "Plus" => "+",
        _ => key,
    });
    shown
}
pub trait Keys {
    fn register(&mut self, value: &str) -> bool;
    fn release(&mut self, value: &str) -> bool;
}
pub struct Shortcut {
    pub value: String,
    pub held: Option<String>,
    pub result: Value,
}
impl Shortcut {
    pub fn new() -> Self {
        Self {
            value: DEFAULT.into(),
            held: None,
            result: json!({}),
        }
    }
    pub fn set(&mut self, value: &str, keys: &mut impl Keys) {
        let value = setting(value);
        if let Some(held) = &self.held {
            if !keys.release(held) {
                self.result =
                    json!({"setting":self.value,"accelerator":held,"on":true,"why":"error"});
                return;
            }
        }
        self.held = None;
        self.value = value.clone();
        if value == "off" {
            self.result = json!({"setting":value,"accelerator":"","on":false});
            return;
        }
        if keys.register(&value) {
            self.held = Some(value.clone());
            self.result = json!({"setting":value,"accelerator":value,"on":true});
            return;
        }
        let mut suggest = None;
        for candidate in [
            "Control+Alt+Space",
            "CommandOrControl+Alt+Space",
            "CommandOrControl+Shift+H",
            "CommandOrControl+Alt+H",
            "CommandOrControl+Shift+Y",
            "CommandOrControl+Alt+Y",
            "CommandOrControl+Shift+J",
        ] {
            if candidate == value {
                continue;
            }
            if keys.register(candidate) {
                if keys.release(candidate) {
                    suggest = Some(candidate);
                } else {
                    self.held = Some(candidate.into());
                    self.result =
                        json!({"setting":value,"accelerator":candidate,"on":true,"why":"error"});
                    return;
                }
                break;
            }
        }
        self.result = json!({"setting":value,"accelerator":value,"on":false,"why":"taken"});
        if let Some(suggest) = suggest {
            self.result["suggest"] = suggest.into();
        }
    }
    pub fn state(&self, restore: bool) -> Value {
        let mut v = self.result.clone();
        v["platform"] = "mac".into();
        v["wayland"] = false.into();
        v["shown"] = display(v["accelerator"].as_str().unwrap_or("")).into();
        v["suggestShown"] = display(v["suggest"].as_str().unwrap_or("")).into();
        v["defaultShown"] = display(DEFAULT).into();
        v["restoreDeviceSetting"] = restore.into();
        v
    }
}
pub fn height(content: f64, available: f64) -> f64 {
    let room = (available * 0.8).floor().max(160.0);
    if content.is_finite() {
        content.ceil().clamp(120.0, room)
    } else {
        160.0_f64.min(room)
    }
}
pub fn session(value: &str) -> bool {
    if value.len() > 4096
        || !value.starts_with("/s/")
        || value.len() == 3
        || value[3..].contains(['/', '?', '#', '\\'])
        || value.chars().any(char::is_control)
    {
        return false;
    }
    let Ok(url) = tauri::Url::parse(&format!("http://127.0.0.1:12345{value}")) else {
        return false;
    };
    url.path() == value && !matches!(&value[3..], "." | "..")
}
fn document(path: &Path) -> Result<Option<Value>, String> {
    use std::io::Read;
    let mut options = std::fs::OpenOptions::new();
    options.read(true);
    #[cfg(unix)]
    {
        use std::os::unix::fs::OpenOptionsExt;
        options.custom_flags(libc::O_NOFOLLOW | libc::O_NONBLOCK);
    }
    let file = match options.open(path) {
        Ok(file) => file,
        Err(error) if error.kind() == std::io::ErrorKind::NotFound => return Ok(None),
        Err(_) => return Err("Quick ask settings cannot be read safely".into()),
    };
    let meta = file
        .metadata()
        .map_err(|_| "Quick ask settings are unavailable")?;
    #[cfg(unix)]
    {
        use std::os::unix::fs::MetadataExt;
        if meta.uid() != unsafe { libc::getuid() } || meta.nlink() != 1 {
            return Err("Quick ask settings have an invalid owner or link count".into());
        }
    }
    if !meta.is_file() || meta.len() > 4096 {
        return Err("Invalid Quick ask settings file".into());
    }
    let mut bytes = Vec::new();
    file.take(4097)
        .read_to_end(&mut bytes)
        .map_err(|_| "Quick ask settings could not be read")?;
    if bytes.len() > 4096 {
        return Err("Quick ask settings are too large".into());
    }
    let value: Value = serde_json::from_slice(&bytes).map_err(|_| "Invalid Quick ask settings")?;
    Ok(Some(value))
}
pub fn read(path: &Path) -> Result<Option<String>, String> {
    Ok(document(path)?.map(|v| setting(v["shortcut"].as_str().unwrap_or(DEFAULT))))
}
pub fn told(path: &Path) -> Result<Option<String>, String> {
    Ok(document(path)?.and_then(|v| {
        v["told"]
            .as_str()
            .filter(|s| s.len() <= 128 && !s.chars().any(char::is_control))
            .map(str::to_owned)
    }))
}
pub fn fingerprint(state: &Value) -> Option<String> {
    let why = state["why"].as_str().filter(|why| !why.is_empty())?;
    Some(format!("{}:{why}", state["accelerator"].as_str()?))
}
pub fn startup_warning(state: &Value, told: Option<&str>) -> Option<String> {
    if state["on"] != false {
        return None;
    }
    fingerprint(state).filter(|value| Some(value.as_str()) != told)
}
#[cfg(test)]
pub fn write(path: &Path, value: &str) -> Result<(), String> {
    write_state(path, value, None)
}
pub fn write_state(path: &Path, value: &str, told: Option<&str>) -> Result<(), String> {
    if told.is_some_and(|s| s.len() > 128 || s.chars().any(char::is_control)) {
        return Err("Invalid Quick ask notice state".into());
    }
    use std::io::Write;
    let _ = read(path)?;
    let parent = path.parent().ok_or("Quick ask settings have no parent")?;
    let temporary = parent.join(format!(".quick-{}.tmp", uuid::Uuid::new_v4()));
    let mut options = std::fs::OpenOptions::new();
    options.write(true).create_new(true);
    #[cfg(unix)]
    {
        use std::os::unix::fs::OpenOptionsExt;
        options.mode(0o600).custom_flags(libc::O_NOFOLLOW);
    }
    let result = (|| {
        let mut file = options
            .open(&temporary)
            .map_err(|_| "Quick ask settings cannot be saved")?;
        file.write_all(
            json!({"shortcut":setting(value),"told":told})
                .to_string()
                .as_bytes(),
        )
        .map_err(|_| "Quick ask settings cannot be written")?;
        file.sync_all()
            .map_err(|_| "Quick ask settings cannot be synced")?;
        let _ = read(path)?;
        std::fs::rename(&temporary, path).map_err(|_| "Quick ask settings cannot be replaced")?;
        Ok(())
    })();
    let _ = std::fs::remove_file(temporary);
    result
}
#[cfg(test)]
mod tests {
    use super::*;
    use std::collections::HashSet;
    #[derive(Default)]
    struct Fake {
        held: HashSet<String>,
        fail_release: bool,
    }
    impl Keys for Fake {
        fn register(&mut self, v: &str) -> bool {
            if v == DEFAULT {
                return false;
            }
            self.held.insert(v.into())
        }
        fn release(&mut self, v: &str) -> bool {
            !self.fail_release && self.held.remove(v)
        }
    }
    #[test]
    fn startup_notice_tracks_the_exact_conflict_and_preserves_settings() {
        let dir = std::env::temp_dir().join(format!("hydor-quick-notice-{}", uuid::Uuid::new_v4()));
        std::fs::create_dir(&dir).unwrap();
        let file = dir.join("quick.json");
        let conflict = json!({"on":false,"why":"taken","accelerator":"Control+Alt+H"});
        let mark = startup_warning(&conflict, None).unwrap();
        write_state(&file, "Control+Alt+H", Some(&mark)).unwrap();
        assert_eq!(read(&file).unwrap().as_deref(), Some("Control+Alt+H"));
        assert!(startup_warning(&conflict, told(&file).unwrap().as_deref()).is_none());
        assert!(startup_warning(
            &json!({"on":false,"why":"taken","accelerator":"Control+Alt+J"}),
            Some(&mark)
        )
        .is_some());
        assert!(startup_warning(&json!({"on":false,"accelerator":""}), None).is_none());
        assert!(startup_warning(
            &json!({"on":true,"why":"error","accelerator":"Control+Alt+H"}),
            None
        )
        .is_none());
        write(&file, "off").unwrap();
        assert_eq!(told(&file).unwrap(), None);
        std::fs::remove_dir_all(dir).unwrap();
    }
    #[test]
    fn accelerator_and_display_keep_upstream_shapes() {
        for (a, b) in [
            ("cmdorctrl + shift + space", DEFAULT),
            ("ctrl++", "Control+Plus"),
            ("command+ctrl+AltGr+F24", "Command+Control+AltGr+F24"),
            ("CmdOrCtrl+Command+Control+Y", "CommandOrControl+Y"),
        ] {
            assert_eq!(accelerator(a).as_deref(), Some(b));
        }
        for a in [
            "Space",
            "Shift+A",
            "Control+Escape",
            "Control+F25",
            "Ctrl+F01",
            "Ctrl+A+B",
            "Ctrl+",
            "Alt++A",
        ] {
            assert!(accelerator(a).is_none(), "{a}");
        }
        assert_eq!(display(DEFAULT), "⇧⌘Space");
        assert_eq!(display("Control+Alt+Return"), "⌃⌥↩");
    }
    #[test]
    fn shortcuts_release_only_owned_keys_and_preserve_failed_release() {
        let mut keys = Fake::default();
        let mut model = Shortcut::new();
        model.set(DEFAULT, &mut keys);
        assert_eq!(model.result["why"], "taken");
        assert!(keys.held.is_empty());
        model.set("Control+Alt+H", &mut keys);
        assert_eq!(model.result["on"], true);
        keys.fail_release = true;
        model.set("off", &mut keys);
        assert_eq!(model.value, "Control+Alt+H");
        assert_eq!(keys.held.len(), 1);
        keys.fail_release = false;
        model.set("off", &mut keys);
        assert!(keys.held.is_empty());
    }
    #[test]
    fn quick_session_destinations_and_height_are_confined() {
        assert!(session("/s/claude:generated"));
        for s in [
            "/s/",
            "/s/..",
            "/s/%2e%2e",
            "/s/a?x",
            "/s/a/b",
            "//outside.invalid",
            "/m/remote/s/a",
            "/api/secrets",
        ] {
            assert!(!session(s), "{s}");
        }
        assert_eq!(height(900.0, 800.0), 640.0);
        assert_eq!(height(f64::NAN, 800.0), 160.0);
    }
    #[test]
    fn settings_roundtrip_never_follows_a_link() {
        let dir = std::env::temp_dir().join(format!("hydor-quick-model-{}", uuid::Uuid::new_v4()));
        std::fs::create_dir(&dir).unwrap();
        let p = dir.join("quick.json");
        assert_eq!(read(&p).unwrap(), None);
        write(&p, "Control+Alt+H").unwrap();
        assert_eq!(read(&p).unwrap().as_deref(), Some("Control+Alt+H"));
        #[cfg(unix)]
        {
            let alias = dir.join("alias");
            std::os::unix::fs::symlink(&p, &alias).unwrap();
            assert!(write(&alias, "off").is_err());
            assert_eq!(read(&p).unwrap().as_deref(), Some("Control+Alt+H"));
        }
        std::fs::remove_dir_all(dir).unwrap();
    }
}
