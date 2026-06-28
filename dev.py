"""
TEB Dev Server Script
Startet den Vite-Entwicklungsserver für die Tourismus Events Breda Website.
Usage: python dev.py
"""

import subprocess
import sys
import os
import webbrowser
from pathlib import Path

PROJECT_DIR = Path(__file__).resolve().parent
PORT = 3000
URL = f"http://localhost:{PORT}/"


def check_node_modules() -> bool:
    """Prüft, ob node_modules existiert."""
    return (PROJECT_DIR / "node_modules").is_dir()


def install_dependencies():
    """Installiert npm-Abhängigkeiten."""
    print("📦 Installiere npm-Abhängigkeiten...")
    try:
        subprocess.run(
            ["npm", "install"],
            cwd=PROJECT_DIR,
            check=True,
            shell=True,
        )
        print("✅ Abhängigkeiten installiert.")
    except subprocess.CalledProcessError as e:
        print(f"❌ Fehler bei npm install: {e}")
        sys.exit(1)


def start_dev_server():
    """Startet den Vite Dev-Server."""
    print(f"\n🚀 Starte Vite Dev-Server auf {URL}")
    print("   Drücke Strg+C zum Beenden.\n")

    try:
        process = subprocess.Popen(
            ["npm", "run", "dev"],
            cwd=PROJECT_DIR,
            shell=True,
            stdout=subprocess.PIPE,
            stderr=subprocess.STDOUT,
            text=True,
            encoding="utf-8",
        )

        server_ready = False
        for line in process.stdout:
            print(line, end="")
            if "Local:" in line and not server_ready:
                server_ready = True
                try:
                    webbrowser.open(URL)
                    print(f"🌐 Browser geöffnet: {URL}")
                except Exception:
                    pass

        process.wait()

    except KeyboardInterrupt:
        print("\n⏹️  Server gestoppt.")
        process.terminate()
        process.wait()
        sys.exit(0)


def main():
    print("=" * 50)
    print("   TEB – Tourismus Events Breda")
    print("   Development Server")
    print("=" * 50)

    os.chdir(PROJECT_DIR)

    if not check_node_modules():
        install_dependencies()

    start_dev_server()


if __name__ == "__main__":
    main()
