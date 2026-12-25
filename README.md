# Austero

App instalable para **Android, Windows y Linux**: contador de tokens por semana (lunes a domingo) con tope configurable y avisos al 75% y 90%, registro manual de uso, y analizador de prompts que los comprime al mínimo (Suave / Austero / Extremo) conservando instrucciones, datos y restricciones, con tokens estimados antes/después y % de ahorro. En español, sin cuenta, datos solo en tu dispositivo.

## Descargas
Los instaladores se generan en GitHub Actions (pestaña Actions → Release) y en Releases cuando se publica una etiqueta `v*`:
- Linux: `.AppImage` y `.deb`
- Windows: instalador NSIS `.exe` y portable `.exe`
- Android: `.apk` (debug, instalable directo; para Play Store hace falta firma release)

## Desarrollo
```bash
npm install
npm start            # Electron (escritorio)
npm run dist:linux   # AppImage + deb
npm run dist:win     # Windows (en Windows o CI)
npx cap add android && npx cap sync android
cd android && ./gradlew assembleDebug   # APK (requiere JDK 17 + Android SDK)
```
Stack: HTML/CSS/JS sin framework + Electron (Windows/Linux) + Capacitor (Android). Una sola base de código en `src/`.

## Licencia
MIT — ver `LICENSE`.
