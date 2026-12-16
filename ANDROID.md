# App Android (instalación directa, sin Play Store)

La web (`index.html`) se empaqueta con [Capacitor](https://capacitorjs.com) como app nativa.
La web en GitHub Pages sigue funcionando igual; el código nativo solo se activa dentro de la app.

## Qué cambia dentro de la app
- **Descargar CSV / Exportar archivo**: abre el menú "Compartir" de Android (Drive, Archivos, WhatsApp…).
- **Pantalla encendida** durante el cronómetro: plugin nativo `keep-awake`.
- **Vibración**: permiso `VIBRATE` declarado.
- **Fin de descanso con el teléfono bloqueado**: notificación local (`@capacitor/local-notifications`)
  programada solo mientras la app está en segundo plano; con la app abierta avisa la barra como siempre.
- `capacitor.js` se agrega solo a la copia `www/` (lo hace `scripts/build-web.mjs`); la web no lo carga.
- Sin service worker: los archivos van dentro de la app y funciona sin internet.

## Compilar el APK
Requisitos: Node 22+, JDK 21, Android SDK (`platforms;android-37`), y `android/local.properties` con `sdk.dir=...`.

```bash
npm install
npm run apk     # copia la web a www/, sincroniza Capacitor y compila
# resultado: android/app/build/outputs/apk/release/app-release.apk
```

## Llave de firma (importante)
`gym-tracker-release.keystore` + `keystore.properties` van en la raíz del repo y **no se suben a GitHub**.
Las actualizaciones deben firmarse con la misma llave para instalarse encima sin borrar los datos.
Para actualizar la app: sube `versionCode` en `android/app/build.gradle`, compila y abre el nuevo APK en el teléfono.
