package canacintraproyecto.servicio;

import canacintraproyecto.modelo.Solicitud;
import canacintraproyecto.modelo.Vacante;

import java.util.List;

public interface ISolicitudServicio {

    public Solicitud crearSolicitud(Solicitud solicitud);

    public void eliminarSolicitud(Integer id);

    public List<Solicitud> obtenerSolicitudes();

}
