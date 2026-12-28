// Abre el simulador de robots en su propia ventana.
// Lleva dentro simulador.html: lo copia en la carpeta de datos del usuario y lo
// abre con Edge o Chrome en modo aplicación (sin barra de direcciones).
// El programa no usa internet (la página solo mira si hay una versión nueva) y no necesita permisos de administrador.
package main

import (
	"bytes"
	_ "embed"
	"net/url"
	"os"
	"os/exec"
	"path/filepath"
	"syscall"
	"unsafe"
)

//go:embed simulador.html
var pagina []byte

const titulo = "Simulador de robots"

func utf16(s string) uintptr {
	p, _ := syscall.UTF16PtrFromString(s)
	return uintptr(unsafe.Pointer(p))
}

func aviso(texto string) {
	syscall.NewLazyDLL("user32.dll").NewProc("MessageBoxW").Call(0, utf16(texto), utf16(titulo), 0x30)
}

// siempre en el mismo sitio, para que el navegador conserve el código guardado
func escribe() (string, error) {
	base, err := os.UserCacheDir() // %LocalAppData%
	if err != nil {
		return "", err
	}
	dir := filepath.Join(base, "SimuladorRobots")
	if err := os.MkdirAll(dir, 0o755); err != nil {
		return "", err
	}
	f := filepath.Join(dir, "simulador.html")
	if viejo, err := os.ReadFile(f); err == nil && bytes.Equal(viejo, pagina) {
		return f, nil
	}
	return f, os.WriteFile(f, pagina, 0o644)
}

func navegador() string {
	for _, rel := range []string{`Microsoft\Edge\Application\msedge.exe`, `Google\Chrome\Application\chrome.exe`} {
		for _, v := range []string{"ProgramFiles(x86)", "ProgramFiles", "ProgramW6432", "LocalAppData"} {
			if d := os.Getenv(v); d != "" {
				p := filepath.Join(d, rel)
				if s, err := os.Stat(p); err == nil && !s.IsDir() {
					return p
				}
			}
		}
	}
	return ""
}

func main() {
	f, err := escribe()
	if err != nil {
		aviso("No se ha podido preparar el simulador:\n" + err.Error())
		return
	}
	if n := navegador(); n != "" {
		u := url.URL{Scheme: "file", Path: "/" + filepath.ToSlash(f)}
		if exec.Command(n, "--app="+u.String(), "--window-size=1300,900").Start() == nil {
			return
		}
	}
	// sin Edge ni Chrome: el navegador que tenga puesto el usuario
	r, _, _ := syscall.NewLazyDLL("shell32.dll").NewProc("ShellExecuteW").Call(0, utf16("open"), utf16(f), 0, 0, 1)
	if r <= 32 {
		aviso("No he encontrado ningún navegador. Abre este archivo con el tuyo:\n" + f)
	}
}
