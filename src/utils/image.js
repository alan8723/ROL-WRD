// src/utils/imagen.js

/**
 * Redimensiona una imagen y la devuelve como string Base64 liviano.
 * @param {File} archivo - Archivo seleccionado desde el input file.
 * @param {number} maxTamano - Ancho/alto máximo en píxeles (por defecto 250).
 * @param {number} calidad - Compresión entre 0 y 1 (por defecto 0.8).
 * @returns {Promise<string>} Data URL en Base64 lista para <img src={...} />
 */
export function procesarImagenABase64(archivo, maxTamano = 250, calidad = 0.8) {
    return new Promise((resolve, reject) => {
        if (!archivo || !archivo.type.startsWith('image/')) {
            reject(new Error('El archivo seleccionado no es una imagen válida.'));
            return;
        }

        const lector = new FileReader();

        lector.onerror = () => reject(new Error('No se pudo leer el archivo.'));

        lector.onload = (evento) => {
            const img = new Image();

            img.onerror = () => reject(new Error('No se pudo procesar la imagen.'));

            img.onload = () => {
                // Calculamos el nuevo tamaño respetando la proporción original
                let { width, height } = img;
                if (width > height) {
                    if (width > maxTamano) {
                        height = Math.round((height * maxTamano) / width);
                        width = maxTamano;
                    }
                } else {
                    if (height > maxTamano) {
                        width = Math.round((width * maxTamano) / height);
                        height = maxTamano;
                    }
                }

                // Dibujamos la imagen achicada en un canvas en memoria (no se muestra en pantalla)
                const canvas = document.createElement('canvas');
                canvas.width = width;
                canvas.height = height;

                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, width, height);

                // Exportamos como WebP (más liviano) o JPEG si el navegador no soporta WebP
                const base64 = canvas.toDataURL('image/webp', calidad);
                resolve(base64);
            };

            img.src = evento.target.result;
        };

        lector.readAsDataURL(archivo);
    });
}
