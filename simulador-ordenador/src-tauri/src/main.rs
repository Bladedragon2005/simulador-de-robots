// Ventana de Windows del simulador de ordenador. La página va dentro del programa.
#![windows_subsystem = "windows"]

fn main() {
    tauri::Builder::default()
        .run(tauri::generate_context!())
        .expect("no se ha podido abrir la ventana");
}
