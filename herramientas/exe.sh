#!/bin/sh
# Hace simulador/SimuladorRobots.exe con Go (el icono ya está dentro de rsrc_windows_amd64.syso)
set -e
cd "$(dirname "$0")/.."
cp simulador/simulador_robots.html windows/simulador.html
cd windows
GOFLAGS=-mod=mod GOOS=windows GOARCH=amd64 CGO_ENABLED=0 go build -buildvcs=false -trimpath -ldflags "-H windowsgui" -o ../simulador/SimuladorRobots.exe .
