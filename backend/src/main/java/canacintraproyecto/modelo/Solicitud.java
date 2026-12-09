package canacintraproyecto.modelo;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;


@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Solicitud {


    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id_solicitud;

    @NotEmpty
    private String nombre;

    @NotNull
    private int edad;

    @NotNull
    private String telefono;

    @NotEmpty
    private String sexo;

    @NotEmpty
    private String nivelEstudios;

    @NotEmpty
    private String linkedin;

    @NotEmpty
    private String facebook;

    @NotEmpty
    private String correo;

    @JsonIgnore
    @ManyToOne
    private Vacante vacante; // Relación con la entidad Vacante

    @Column(name = "id_vacante") // Nombre de la columna que almacena el ID de la vacante
    private int id_vacante;



}