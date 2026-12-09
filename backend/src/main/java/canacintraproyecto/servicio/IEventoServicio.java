package canacintraproyecto.servicio;

import canacintraproyecto.modelo.Evento;
import org.springframework.data.jpa.repository.JpaRepository;

public interface IEventoServicio extends JpaRepository<Evento, Long> {
}
