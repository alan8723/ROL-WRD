import { useRef } from 'react';
import { procesarImagenABase64 } from '../../../utils/image';
import './RetratoSelector.css';

export function RetratoSelector({
    imagen,
    nombre,
    onActualizar,
    onNotificar,
    soloLectura = false,
}) {
    const inputArchivoRef = useRef(null);

    const manejarSeleccionArchivo = async (evento) => {
        const archivo = evento.target.files?.[0];
        if (!archivo) return;

        try {
            const imagenBase64 = await procesarImagenABase64(archivo, 250, 0.8);
            onActualizar({ imagen: imagenBase64 });
            onNotificar?.('Retrato cargado correctamente.', 'exito');
        } catch (error) {
            onNotificar?.(error.message || 'No se pudo cargar la imagen.', 'error');
        } finally {
            // Limpiamos el input para permitir volver a subir el mismo archivo si hace falta
            evento.target.value = '';
        }
    };

    const quitarImagen = () => {
        onActualizar({ imagen: '' });
    };

    return (
        <div className="retrato-selector">
            <div className="retrato-marco">
                {imagen ? (
                    <img
                        src={imagen}
                        alt={nombre ? `Retrato de ${nombre}` : 'Retrato del personaje'}
                        className="retrato-img"
                    />
                ) : (
                    <div className="retrato-placeholder">
                        <span>Sin retrato</span>
                    </div>
                )}
            </div>

            {!soloLectura && (
                <div className="retrato-controles">
                    <input
                        ref={inputArchivoRef}
                        type="file"
                        accept="image/*"
                        onChange={manejarSeleccionArchivo}
                        style={{ display: 'none' }}
                    />

                    <div className="retrato-botones">
                        <button
                            type="button"
                            className="btn-retrato"
                            onClick={() => inputArchivoRef.current?.click()}
                        >
                            {imagen ? 'Cambiar Imagen' : 'Subir Imagen'}
                        </button>

                        {imagen && (
                            <button
                                type="button"
                                className="btn-retrato btn-retrato-quitar"
                                onClick={quitarImagen}
                            >
                                Quitar
                            </button>
                        )}
                    </div>

                    <input
                        type="text"
                        className="retrato-url-input"
                        placeholder="O pega una URL de imagen..."
                        value={imagen.startsWith('data:') ? '' : imagen}
                        onChange={(e) => onActualizar({ imagen: e.target.value })}
                    />
                </div>
            )}
        </div>
    );
}
