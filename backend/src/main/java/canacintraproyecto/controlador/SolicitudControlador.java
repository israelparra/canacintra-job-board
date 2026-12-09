package canacintraproyecto.controlador;


import canacintraproyecto.modelo.Solicitud;
import canacintraproyecto.modelo.Vacante;
import canacintraproyecto.repositorio.SolicitudRepositorio;
import canacintraproyecto.repositorio.VacanteRepositorio;
import canacintraproyecto.servicio.ISolicitudServicio;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/solicitud")
@CrossOrigin(origins = "http://localhost")
public class SolicitudControlador {

    @Autowired
    VacanteRepositorio vacanteRepositorio;

    @Autowired
    SolicitudRepositorio solicitudRepositorio;

    @Autowired
    ISolicitudServicio servicioSolicitud;



    @PostMapping("/crear")
    public ResponseEntity<Solicitud> crearSolicitud(@Valid @RequestBody Solicitud solicitud){
        // Busca la vacante por su ID
        int idVacante = solicitud.getId_vacante(); // Asegúrate de que tengas un método getIdVacante en tu entidad Solicitud
        Vacante vacante = vacanteRepositorio.findById(idVacante).orElse(null);

        if (vacante == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }

        // Establece la relación con la vacante
        solicitud.setVacante(vacante);

        // Guarda la solicitud en la base de datos
        servicioSolicitud.crearSolicitud(solicitud);

        return ResponseEntity.status(HttpStatus.CREATED).build();
    }


    @DeleteMapping("/eliminar/{id}")
    public ResponseEntity<Solicitud> eliminarSolicitud(@PathVariable Integer id) {
        Optional<Solicitud> solicitud = solicitudRepositorio.findById(id);
        if (solicitud.isPresent()) {
            servicioSolicitud.eliminarSolicitud(id);
            return ResponseEntity.noContent().build();
        } else {
            return ResponseEntity.notFound().build();
        }
    }


    @GetMapping("/obtener")
    public ResponseEntity<List<Solicitud>> obtenerSolicitudes(){
        List<Solicitud> lista = servicioSolicitud.obtenerSolicitudes();
        return ResponseEntity.ok().body(lista);
    }


}