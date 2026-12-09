package canacintraproyecto.servicio;

import canacintraproyecto.modelo.Solicitud;
import canacintraproyecto.repositorio.SolicitudRepositorio;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SolicitudServicio implements ISolicitudServicio{

    @Autowired
    SolicitudRepositorio solicitudRepositorio;

    @Override
    public Solicitud crearSolicitud(Solicitud solicitud) {
        return solicitudRepositorio.save(solicitud);
    }

    @Override
    public void eliminarSolicitud(Integer id) {
        solicitudRepositorio.deleteById(id);
    }

    @Override
    public List<Solicitud> obtenerSolicitudes() {
        return solicitudRepositorio.findAll();
    }

}