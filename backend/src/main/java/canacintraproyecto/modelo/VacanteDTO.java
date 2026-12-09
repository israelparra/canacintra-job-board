package canacintraproyecto.modelo;

import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import java.util.Date;


@Data
@AllArgsConstructor
@NoArgsConstructor
public class VacanteDTO {

    private int id_vacante;
    private String titulo;
    private String empresa;
    private String descripcion;
    private String ubicacion;
    private String tipo;
    private String experiencia;
    private String estudio;
    private String categoria;
    private Double salario;
    private String correo;
    private String telefono;
    private String espacio_trabajo;

    @JsonFormat(pattern = "yyyy-MM-dd")
    @DateTimeFormat(pattern = "yyyy-MM-dd")
    private Date fecha_publicacion;

    private String imagenBase64;


}