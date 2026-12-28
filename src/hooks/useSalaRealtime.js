import { useEffect, useRef, useCallback } from 'react';
import { supabase } from '../utils/supabaseClient';
import { desdeFilaSala } from '../service/salasService';
import { desdeFilaParticipante } from '../service/participantesSalaService';
import { desdeFilaEnemigo } from '../service/enemigosSalaService';
import { desdeFilaTirada } from '../service/tiradasSalaService';

export function useSalaRealtime(salaId, callbacks) {
  const callbacksRef = useRef(callbacks);
  const channelRef = useRef(null);

  useEffect(() => {
    callbacksRef.current = callbacks;
  });

  useEffect(() => {
    if (!salaId) return undefined;

    const channel = supabase
      .channel(`sala-${salaId}`)
      .on('broadcast', { event: 'enemigo-visibilidad' }, ({ payload }) => {
        if (payload?.enemigoId) {
          callbacksRef.current?.onEnemigoVisibilidadBroadcast?.(payload);
        }
      })
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'salas', filter: `id=eq.${salaId}` },
        (payload) => {
          if (payload.eventType === 'UPDATE' && payload.new) {
            callbacksRef.current?.onSalaActualizada?.(desdeFilaSala(payload.new));
          }
        }
      )
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'sala_participantes',
          filter: `sala_id=eq.${salaId}`,
        },
        (payload) => {
          const cb = callbacksRef.current;
          if (payload.eventType === 'INSERT' && payload.new) {
            cb?.onParticipanteInsertado?.(desdeFilaParticipante(payload.new));
          } else if (payload.eventType === 'UPDATE' && payload.new) {
            cb?.onParticipanteActualizado?.(desdeFilaParticipante(payload.new));
          } else if (payload.eventType === 'DELETE' && payload.old?.id) {
            cb?.onParticipanteEliminado?.(payload.old.id);
          }
        }
      )
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'enemigos_sala',
          filter: `sala_id=eq.${salaId}`,
        },
        (payload) => {
          const cb = callbacksRef.current;
          if (payload.eventType === 'INSERT' && payload.new) {
            cb?.onEnemigoInsertado?.(desdeFilaEnemigo(payload.new));
          } else if (payload.eventType === 'UPDATE' && payload.new) {
            if (payload.new.visible_para_jugadores === false) {
              cb?.onEnemigoActualizado?.({
                ...desdeFilaEnemigo(payload.new),
                visibleParaJugadores: false,
              });
            } else {
              cb?.onEnemigoActualizado?.(desdeFilaEnemigo(payload.new));
            }
          } else if (payload.eventType === 'DELETE' && payload.old?.id) {
            cb?.onEnemigoEliminado?.(payload.old.id);
          }
        }
      )
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'tiradas_sala',
          filter: `sala_id=eq.${salaId}`,
        },
        (payload) => {
          const cb = callbacksRef.current;
          if (payload.eventType === 'INSERT' && payload.new) {
            cb?.onTiradaInsertada?.(desdeFilaTirada(payload.new));
          } else if (payload.eventType === 'DELETE' && payload.old?.id) {
            cb?.onTiradaEliminada?.(payload.old.id);
          }
        }
      )
      .subscribe();

    channelRef.current = channel;

    return () => {
      channelRef.current = null;
      supabase.removeChannel(channel);
    };
  }, [salaId]);

  const enviarEvento = useCallback((event, payload) => {
    channelRef.current?.send({
      type: 'broadcast',
      event,
      payload,
    });
  }, []);

  return { enviarEvento };
}
