package canacintraproyecto.repositorio;

import canacintraproyecto.modelo.Solicitud;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SolicitudRepositorio extends JpaRepository<Solicitud, Integer> {
}
