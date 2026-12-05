[English](README.md) | [Español](README.es.md)

# Notificador de World Boss de GW2
- Selecciona uno o varios horarios de los bosses para los que se quiera notificar.
- Las notificaciones se envian a [ntfy.sh](https://ntfy.sh/). En el navegador se pueden ver en [ntfy.sh/app](https://ntfy.sh/app). (Se reciben en el SO si están activadas y en dispositivo móvil con la aplicación instalada.)
- Archivo `config.js` con variables para personalizar. Las horas se actualizan automáticamente según la zona horaria del servidor.
- Las opciones se guardan en el archivo seleccion.json y en local storage. Si se modifica alguna selección desde varios navegadores hay que actualizar la página para ver los cambios.

# Instalar y ejecutar
```bash
npm install
```

```bash
node server.js
```

> [!NOTE] 
> Este proyecto está configurado y probado para funcionar con Node.js `v16.20.1` y npm `8.19.4`.
> Si usas una versión superior de Node.js (v18 o superior) y quieres actualizar las dependencias a sus versiones más recientes compatibles con tu entorno, ejecuta:
>   ```bash
>   npm update
>   ```

- Añadido archivo `ecosystem.config.js` de configuración para PM2: 
  ```
  pm2 start ecosystem.config.js
  ```

Ir a **localhost:puerto** y seleccionar bosses y horas.

# Imágenes
Interfaz:

![Notificador_UI](./assets/images/notifier.png "UI")

Notificación de ejemplo:

![Notificacion](./assets/images/notification.png "Notificación")