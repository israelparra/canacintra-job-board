package canacintraproyecto.controlador;

import canacintraproyecto.modelo.Evento;
import canacintraproyecto.servicio.EventoServicio;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import javax.swing.text.html.Option;
import java.io.IOException;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/evento")
@CrossOrigin(origins = "http://localhost")
public class EventoControlador {

    @Autowired
    private EventoServicio eventoService;

    @PostMapping("/upload")
    public ResponseEntity<Map<String, String>> subirImagen(@RequestParam("file") MultipartFile file,
                                                           @RequestParam("titulo") String titulo,
                                                           @RequestParam("descripcion") String descripcion) {
        try {
            byte[] imagenBytes = file.getBytes();

            Evento nuevoEvento = new Evento();
            nuevoEvento.setTitulo(titulo);
            nuevoEvento.setDescripcion(descripcion);
            nuevoEvento.setImagen(imagenBytes);

            eventoService.guardarEvento(nuevoEvento);

            Map<String, String> respuesta = new HashMap<>();
            respuesta.put("mensaje", "Imagen subida exitosamente");

            return new ResponseEntity<>(respuesta, HttpStatus.OK);
        } catch (IOException e) {
            e.printStackTrace();
            return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @GetMapping("/obtenerEventos")
    public ResponseEntity<List<Evento>> obtenerEventos() {
        List<Evento> eventos = eventoService.obtenerTodosLosEventos();
        return new ResponseEntity<>(eventos, HttpStatus.OK);
    }

    @GetMapping("/obtenerEvento/{id}")
    public ResponseEntity<Evento> obtenerEventoPorId(@PathVariable Long id) {
        Optional<Evento> optionalEvento = eventoService.obtenerEventoPorId(id);

        return optionalEvento
                .map(evento -> new ResponseEntity<>(evento, HttpStatus.OK))
                .orElseGet(() -> new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }

    @PostMapping(value = "/actualizarEvento/{id}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Evento> actualizarEvento(
            @PathVariable Long id,
            @RequestPart("eventoActualizado") Evento eventoActualizado,
            @RequestPart("file") MultipartFile file) {

        Optional<Evento> optionalEvento = eventoService.obtenerEventoPorId(id);

        if (optionalEvento.isPresent()) {
            Evento eventoExistente = optionalEvento.get();

            // Actualizar los campos del evento existente con los nuevos valores
            eventoExistente.setTitulo(eventoActualizado.getTitulo());
            eventoExistente.setDescripcion(eventoActualizado.getDescripcion());

            // Manejar la actualización de la imagen solo si se proporciona un nuevo archivo
            if (file != null && !file.isEmpty()) {
                try {
                    // Guardar la nueva imagen en tu sistema de archivos o almacén de imágenes
                    byte[] nuevaImagenBytes = file.getBytes();
                    eventoExistente.setImagen(nuevaImagenBytes);
                } catch (IOException e) {
                    e.printStackTrace();
                    return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
                }
            }

            // Guarda el evento actualizado
            Evento eventoGuardado = eventoService.guardarEventoAct(eventoExistente);

            return new ResponseEntity<>(eventoGuardado, HttpStatus.OK);
        } else {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }


    @DeleteMapping("/eliminarEvento/{id}")
    public ResponseEntity<Map<String, String>> eliminarEvento(@PathVariable Long id) {
        Optional<Evento> optionalEvento = eventoService.obtenerEventoPorId(id);

        if (optionalEvento.isPresent()) {
            eventoService.eliminarEvento(id);
            Map<String, String> respuesta = new HashMap<>();
            respuesta.put("mensaje", "Evento eliminado exitosamente");
            return new ResponseEntity<>(respuesta, HttpStatus.OK);
        } else {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }


}



