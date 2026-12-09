package canacintraproyecto.modelo;

import com.fasterxml.jackson.annotation.JsonFormat;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import java.util.Date;
import java.util.List;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Vacante  {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id_vacante;

    @NotEmpty(message = "El titulo no puede estar vacío")
    @Size(min = 2, max = 200, message = "El titulo debe tener entre 2 y 50 caracteres")
    private String titulo;

    @NotEmpty
    private String empresa;

    @NotEmpty
    private String descripcion;

    private String ubicacion;

    private String tipo;

    private String categoria;

    private String experiencia;

    private String estudio;

    private Double salario;

    @Email
    private String correo;

    private String telefono;

    private String espacio_trabajo;

    @JsonFormat(pattern = "yyyy-MM-dd")
    @DateTimeFormat(pattern = "yyyy-MM-dd")
    @NotNull(message = "La fecha no puede estar vacía")
    private Date fecha_publicacion;

    @Lob
    @Column(columnDefinition = "MEDIUMBLOB")
    private byte[] imagen;

    @OneToMany(mappedBy = "vacante" , cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Solicitud> solicitudes;



}