#[tauri::command]
fn approved_export_path(filename: String) -> Result<String, String> {
    if filename.contains('/') || filename.contains('\\') || filename.contains("..") {
        return Err("Filename must not contain a path.".into());
    }
    if !filename.ends_with(".csv") {
        return Err("Only CSV export is approved.".into());
    }
    Ok(filename)
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![approved_export_path])
        .run(tauri::generate_context!())
        .expect("error while running desktop application");
}
