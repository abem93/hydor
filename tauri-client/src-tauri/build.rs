fn main() {
    if std::env::var("CARGO_CFG_TARGET_OS").as_deref() == Ok("macos")
        && std::env::var_os("CARGO_FEATURE_VAULT_FIXTURE").is_none()
    {
        println!("cargo:rerun-if-changed=native/quick_capture.m");
        println!("cargo:rerun-if-changed=native/print_page.m");
        println!("cargo:rerun-if-changed=native/default_browser.m");
        let out = std::path::PathBuf::from(std::env::var_os("OUT_DIR").unwrap());
        let arch = match std::env::var("CARGO_CFG_TARGET_ARCH").unwrap().as_str() {
            "aarch64" => "arm64",
            "x86_64" => "x86_64",
            _ => panic!("Unsupported macOS architecture"),
        };
        let archive = out.join("libhydor_capture.a");
        if archive.exists() {
            std::fs::remove_file(&archive).expect("Remove the previous native archive");
        }
        let mut objects = Vec::new();
        for name in ["quick_capture", "print_page", "default_browser"] {
            let object = out.join(format!("{name}.o"));
            assert!(std::process::Command::new("/usr/bin/xcrun")
                .args(["--sdk", "macosx", "clang", "-fobjc-arc", "-fblocks", "-mmacosx-version-min=12.0", "-arch", arch, "-c"])
                .arg(format!("native/{name}.m")).arg("-o").arg(&object)
                .status().expect("Native compiler").success(), "Native compilation failed: {name}");
            objects.push(object);
        }
        assert!(std::process::Command::new("/usr/bin/ar").arg("crs").arg(&archive).args(&objects)
            .status().expect("Native archive").success(), "Native archive failed");
        println!("cargo:rustc-link-search=native={}", out.display());
        println!("cargo:rustc-link-lib=static=hydor_capture");
        println!("cargo:rustc-link-lib=framework=AppKit");
        println!("cargo:rustc-link-lib=framework=PDFKit");
        println!("cargo:rustc-link-lib=framework=CoreGraphics");
        println!("cargo:rustc-link-arg=-Wl,-weak_framework,ScreenCaptureKit");
    }

    tauri_build::try_build(tauri_build::Attributes::new().app_manifest(
        tauri_build::AppManifest::new().commands(&[
            "choose_folder",
            "full_disk_access",
            "browser_defaults",
            "take_open_links",
            "reveal_file",
            "refresh_sign_in",
            "vault_action",
            "password_action",
            "print_browser",
            "filtering_action",
            "open_external",
            "stop_computer",
            "listen_notices",
            "notices_state",
            "test_notice",
            "notice_settings",
            "quick_settings",
            "quick_window",
        ]),
    ))
    .expect("Could not build the restricted native command manifest");
}
