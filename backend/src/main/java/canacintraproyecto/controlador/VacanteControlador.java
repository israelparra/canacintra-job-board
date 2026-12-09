package canacintraproyecto.controlador;

import canacintraproyecto.modelo.Solicitud;
import canacintraproyecto.modelo.Vacante;
import canacintraproyecto.modelo.VacanteDTO;
import canacintraproyecto.repositorio.VacanteRepositorio;
import canacintraproyecto.servicio.IVacanteServicio;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.ArrayList;
import java.util.Base64;
import java.util.List;


@RestController
@RequestMapping("/admin")
@CrossOrigin(origins = "http://localhost")
public class VacanteControlador {

    @Autowired
    VacanteRepositorio vacanteRepositorio;

    @Autowired
    IVacanteServicio servicioVacante;


    @PostMapping("/crear")
    public ResponseEntity<Vacante> crearVacante(@Valid Vacante vacante, @RequestParam("imagenn") MultipartFile imagen) {
        try {
            if (!imagen.isEmpty()) {
                vacante.setImagen(imagen.getBytes());
            }
            servicioVacante.crearVacante(vacante);
            return ResponseEntity.status(HttpStatus.CREATED).build();
        } catch (IOException e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }


    @DeleteMapping("/eliminar/{id}")
    public ResponseEntity<Vacante> eliminarVacante(@PathVariable Integer id){
        servicioVacante.eliminarVacante(id);
        return ResponseEntity.noContent().build();
    }


    @PostMapping("/actualizar/{id}")
    public ResponseEntity<Vacante> actualizarVacante(
            @PathVariable Integer id,
            @RequestParam(value = "imagenn", required = false) MultipartFile nuevaImagen,
            @RequestParam(value = "imagenBytes", required = false) MultipartFile imagenBytes,
            @ModelAttribute Vacante nuevaVacante) {

        try {
            Vacante vacanteExistente = servicioVacante.obtenerVacantePorId(id);

            // Omitir la actualización de la imagen si no se proporciona una nueva imagen
            if (nuevaImagen != null && nuevaImagen.getSize() > 0) {
                vacanteExistente.setImagen(nuevaImagen.getBytes());
            } else if (imagenBytes != null && imagenBytes.getSize() > 0) {
                // Si se proporciona una imagen en bytes, usarla directamente
                vacanteExistente.setImagen(imagenBytes.getBytes());
            }

            // Resto del código para actualizar otros campos de la vacante...
            vacanteExistente.setTitulo(nuevaVacante.getTitulo());
            vacanteExistente.setEmpresa(nuevaVacante.getEmpresa());
            vacanteExistente.setDescripcion(nuevaVacante.getDescripcion());
            vacanteExistente.setUbicacion(nuevaVacante.getUbicacion());
            vacanteExistente.setTipo(nuevaVacante.getTipo());
            vacanteExistente.setExperiencia(nuevaVacante.getExperiencia());
            vacanteExistente.setEstudio(nuevaVacante.getEstudio());
            vacanteExistente.setSalario(nuevaVacante.getSalario());
            vacanteExistente.setCorreo(nuevaVacante.getCorreo());
            vacanteExistente.setTelefono(nuevaVacante.getTelefono());
            vacanteExistente.setEspacio_trabajo(nuevaVacante.getEspacio_trabajo());
            vacanteExistente.setFecha_publicacion(nuevaVacante.getFecha_publicacion());
            vacanteExistente.setCategoria(nuevaVacante.getCategoria());

            // Guardar la vacante actualizada
            servicioVacante.actualizarVacante(vacanteExistente);

            return ResponseEntity.ok(vacanteExistente);
        } catch (IOException e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }


    private VacanteDTO convertirAVacanteDTO(Vacante vacante) {
        VacanteDTO vacanteDTO = new VacanteDTO();
        vacanteDTO.setId_vacante(vacante.getId_vacante());
        vacanteDTO.setTitulo(vacante.getTitulo());
        vacanteDTO.setEmpresa(vacante.getEmpresa());
        vacanteDTO.setDescripcion(vacante.getDescripcion());
        vacanteDTO.setUbicacion(vacante.getUbicacion());
        vacanteDTO.setTipo(vacante.getTipo());
        vacanteDTO.setExperiencia(vacante.getExperiencia());
        vacanteDTO.setEstudio(vacante.getEstudio());
        vacanteDTO.setCategoria(vacante.getCategoria());
        vacanteDTO.setSalario(vacante.getSalario());
        vacanteDTO.setCorreo(vacante.getCorreo());
        vacanteDTO.setTelefono(vacante.getTelefono());
        vacanteDTO.setEspacio_trabajo(vacante.getEspacio_trabajo());
        vacanteDTO.setFecha_publicacion(vacante.getFecha_publicacion());

        // Convertir bytes de imagen a Base64
        byte[] imagenBytes = vacante.getImagen();
        if (imagenBytes != null && imagenBytes.length > 0) {
            String imagenBase64 = Base64.getEncoder().encodeToString(imagenBytes);
            vacanteDTO.setImagenBase64(imagenBase64);
        }

        return vacanteDTO;
    }


    @GetMapping("/obtenerPorIdDTO/{id}")
    public ResponseEntity<VacanteDTO> obtenerPorIdDTO(@PathVariable Integer id) {
        Vacante vacante = servicioVacante.obtenerVacantePorId(id);

        if (vacante != null) {
            VacanteDTO vacanteDTO = convertirAVacanteDTO(vacante);
            return ResponseEntity.ok(vacanteDTO);
        } else {
            return ResponseEntity.notFound().build();
        }

    }


    @GetMapping("/obtenerPorId/{id}")
    public ResponseEntity<Vacante> obtenerVacantePorId(@PathVariable Integer id) {
        Vacante vacante = servicioVacante.obtenerVacantePorId(id);

        if (vacante == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(vacante);
    }


    @GetMapping("/obtener")
    public ResponseEntity<List<Vacante>> obtenerVacantes(){
        List<Vacante> lista = servicioVacante.obtenerVacantes();
        return ResponseEntity.ok().body(lista);
    }


    @GetMapping("/obtenerDTO")
    public ResponseEntity<List<VacanteDTO>> obtenerVacantesConImagenes() {
        List<Vacante> listaVacantes = servicioVacante.obtenerVacantes();
        List<VacanteDTO> listaVacantesDTO = new ArrayList<>();

        for (Vacante vacante : listaVacantes) {
            VacanteDTO vacanteDTO = convertirAVacanteDTO(vacante);
            listaVacantesDTO.add(vacanteDTO);
        }

        return ResponseEntity.ok(listaVacantesDTO);
    }


    @GetMapping("/obtenerCategorias")
    public ResponseEntity<List<String>> obtenerCategorias() {
        List<String> categorias = vacanteRepositorio.obtenerCategorias(); // Suponiendo que tienes un método en tu repositorio para obtener categorías.

        if (categorias.isEmpty()) {
            return ResponseEntity.noContent().build();
        }

        return ResponseEntity.ok(categorias);
    }


    @GetMapping("/buscarVacantes/{palabraClave}")
    public ResponseEntity<List<VacanteDTO>>buscarVacantesPorPalabraClave(@PathVariable String palabraClave) {
        List<Vacante> listaVacantes = vacanteRepositorio.buscarVacantesPorPalabraClave(palabraClave);
        List<VacanteDTO> listaVacantesDTO = new ArrayList<>();

        for (Vacante vacante : listaVacantes) {
            VacanteDTO vacanteDTO = convertirAVacanteDTO(vacante);
            listaVacantesDTO.add(vacanteDTO);
        }

        return ResponseEntity.ok(listaVacantesDTO);
    }

    @GetMapping("/buscarVacantesCategoria/{categoria}")
    public  ResponseEntity<List<VacanteDTO>> buscarVacantesPorCategoria(@PathVariable String categoria) {
        List<Vacante> listaVacantes = vacanteRepositorio.findByCategoria(categoria);
        List<VacanteDTO> listaVacantesDTO = new ArrayList<>();

        for (Vacante vacante : listaVacantes) {
            VacanteDTO vacanteDTO = convertirAVacanteDTO(vacante);
            listaVacantesDTO.add(vacanteDTO);
        }

        return ResponseEntity.ok(listaVacantesDTO);
    }



    @GetMapping("/buscarPorRangoSalario/{rangoSalario}")
    public ResponseEntity<List<VacanteDTO>> buscarVacantesPorRangoSalario(@PathVariable String rangoSalario) {
        // Divide el rango de salario en dos valores separados
        String[] salarios = rangoSalario.split("-");

        if (salarios.length != 2) {
            return ResponseEntity.badRequest().build(); // Devuelve un error si el formato del rango no es válido
        }

        String minSalario = salarios[0];
        String maxSalario = salarios[1];

        List<Vacante> listaVacantes = vacanteRepositorio.buscarVacantesPorRangoSalario(minSalario, maxSalario);

        List<VacanteDTO> listaVacantesDTO = new ArrayList<>();

        for (Vacante vacante : listaVacantes) {
            VacanteDTO vacanteDTO = convertirAVacanteDTO(vacante);
            listaVacantesDTO.add(vacanteDTO);
        }

        return ResponseEntity.ok(listaVacantesDTO);
    }



    @GetMapping("/buscarPorSalarioYCategoria/{rangoSalario}/{categoria}")
    public ResponseEntity<List<VacanteDTO>>  buscarVacantesPorSalarioYCategoria(@PathVariable String rangoSalario, @PathVariable String categoria) {
        // Divide el rango de salario en dos valores separados
        String[] salarios = rangoSalario.split("-");

        if (salarios.length != 2) {
            return ResponseEntity.badRequest().build(); // Devuelve un error si el formato del rango no es válido
        }

        String minSalario = salarios[0];
        String maxSalario = salarios[1];



        // Realiza una búsqueda que combine ambos filtros
        List<Vacante> listaVacantes = vacanteRepositorio.buscarVacantesPorSalarioYCategoria(minSalario,maxSalario, categoria);
        List<VacanteDTO> listaVacantesDTO = new ArrayList<>();

        for (Vacante vacante : listaVacantes) {
            VacanteDTO vacanteDTO = convertirAVacanteDTO(vacante);
            listaVacantesDTO.add(vacanteDTO);
        }

        return ResponseEntity.ok(listaVacantesDTO);
    }

    @GetMapping("/buscarPorClaveSalarioYCategoria/{keyword}/{rangoSalario}/{categoria}")
    public ResponseEntity<List<VacanteDTO>>  buscarVacantesPorClaveSalarioYCategoria(@PathVariable String keyword ,@PathVariable String rangoSalario, @PathVariable String categoria) {
        // Divide el rango de salario en dos valores separados
        String[] salarios = rangoSalario.split("-");

        if (salarios.length != 2) {
            return ResponseEntity.badRequest().build(); // Devuelve un error si el formato del rango no es válido
        }

        String minSalario = salarios[0];
        String maxSalario = salarios[1];



        // Realiza una búsqueda que combine ambos filtros
        List<Vacante> listaVacantes = vacanteRepositorio.buscarVacantesPorClaveSalarioYCategoria(keyword,minSalario,maxSalario, categoria);
        List<VacanteDTO> listaVacantesDTO = new ArrayList<>();

        for (Vacante vacante : listaVacantes) {
            VacanteDTO vacanteDTO = convertirAVacanteDTO(vacante);
            listaVacantesDTO.add(vacanteDTO);
        }

        return ResponseEntity.ok(listaVacantesDTO);
    }

    @GetMapping("/buscarPorClaveSalario/{keyword}/{rangoSalario}")
    public  ResponseEntity<List<VacanteDTO>>  buscarVacantesPorClaveSalario(@PathVariable String keyword ,@PathVariable String rangoSalario) {
        // Divide el rango de salario en dos valores separados
        String[] salarios = rangoSalario.split("-");

        if (salarios.length != 2) {
            return ResponseEntity.badRequest().build(); // Devuelve un error si el formato del rango no es válido
        }

        String minSalario = salarios[0];
        String maxSalario = salarios[1];



        // Realiza una búsqueda que combine ambos filtros
        List<Vacante> listaVacantes = vacanteRepositorio.buscarVacantesPorClaveSalario(keyword,minSalario,maxSalario);

        List<VacanteDTO> listaVacantesDTO = new ArrayList<>();

        for (Vacante vacante : listaVacantes) {
            VacanteDTO vacanteDTO = convertirAVacanteDTO(vacante);
            listaVacantesDTO.add(vacanteDTO);
        }

        return ResponseEntity.ok(listaVacantesDTO);
    }


    @GetMapping("/buscarPorClaveYCategoria/{keyword}/{categoria}")
    public ResponseEntity<List<VacanteDTO>> buscarVacantesPorClaveYCategoria(@PathVariable String keyword , @PathVariable String categoria) {
        // Realiza una búsqueda que combine ambos filtros
        List<Vacante> listaVacantes = vacanteRepositorio.buscarVacantesPorClaveYCategoria(keyword, categoria);
        List<VacanteDTO> listaVacantesDTO = new ArrayList<>();

        for (Vacante vacante : listaVacantes) {
            VacanteDTO vacanteDTO = convertirAVacanteDTO(vacante);
            listaVacantesDTO.add(vacanteDTO);
        }

        return ResponseEntity.ok(listaVacantesDTO);
    }

    //@PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/obtenerP")
    public ResponseEntity<Page<Vacante>> obtenerVacantesPaginadas(@PageableDefault(size = 10, page = 0) Pageable pageable) {
        Page<Vacante> vacantes = servicioVacante.obtenerVacantesP(pageable);
        return ResponseEntity.ok(vacantes);
    }


    @GetMapping("/solicitudes/{id}")
    public ResponseEntity<Page<Solicitud>> obtenerSolicitudesPorVacante(
            @PathVariable Integer id,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size
    ) {
        Vacante vacante = servicioVacante.obtenerVacantePorId(id);

        if (vacante == null) {
            return ResponseEntity.notFound().build();
        }

        List<Solicitud> solicitudes = vacante.getSolicitudes();
        int totalSolicitudes = solicitudes.size();

        // Calcula el índice de inicio y final de manera segura
        int startIndex = page * size;
        int endIndex = Math.min(startIndex + size, totalSolicitudes);

        // Valida si la página solicitada es mayor que el número total de páginas
        if (page * size >= totalSolicitudes) {
            return ResponseEntity.noContent().build(); // O devuelve un mensaje de error
        }

        // Subconjuga la lista de solicitudes
        List<Solicitud> paginatedSolicitudes = solicitudes.subList(startIndex, endIndex);

        Pageable pageable = PageRequest.of(page, size);
        Page<Solicitud> pageResponse = new PageImpl<>(paginatedSolicitudes, pageable, totalSolicitudes);

        return ResponseEntity.ok(pageResponse);
    }


}