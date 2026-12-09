package canacintraproyecto.repositorio;

import canacintraproyecto.modelo.Vacante;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface VacanteRepositorio extends JpaRepository<Vacante, Integer> {

    Vacante findBySalario(double salario);

    List<Vacante>findByCategoria(String categoria);


    // Consulta personalizada para buscar vacantes por palabra clave en cualquier atributo
    @Query("SELECT v FROM Vacante v WHERE " +
            "v.titulo LIKE %:palabraClave% OR " +
            "v.empresa LIKE %:palabraClave% OR " +
            "v.descripcion LIKE %:palabraClave% OR " +
            "v.ubicacion LIKE %:palabraClave% OR " +
            "v.tipo LIKE %:palabraClave% OR " +
            "v.experiencia LIKE %:palabraClave% OR " +
            "v.estudio LIKE %:palabraClave% OR " +
            "v.correo LIKE %:palabraClave% OR " +
            "v.categoria LIKE %:palabraClave% OR " +
            "v.telefono LIKE %:palabraClave% OR " +
            "v.espacio_trabajo LIKE %:palabraClave%")
    List<Vacante> buscarVacantesPorPalabraClave(@Param("palabraClave") String palabraClave);

    // Consulta personalizada para buscar vacantes por rango de salario
    @Query("SELECT v FROM Vacante v WHERE v.salario >= CAST(:minSalario AS double) AND v.salario <= CAST(:maxSalario AS double)")
    List<Vacante> buscarVacantesPorRangoSalario(
            @Param("minSalario") String minSalario,
            @Param("maxSalario") String maxSalario
    );

    @Query("SELECT v FROM Vacante v WHERE v.salario BETWEEN CAST(:minSalario AS double) AND CAST(:maxSalario AS double) AND v.categoria = :categoria")
    List<Vacante> buscarVacantesPorRangoSalarioYCategoria(
            @Param("minSalario") String minSalario,
            @Param("maxSalario") String maxSalario,
            @Param("categoria") String categoria
    );

    @Query("SELECT v FROM Vacante v WHERE CAST(v.salario AS double) >= CAST(:minSalario AS double) AND CAST(v.salario AS double) <= CAST(:maxSalario AS double) AND v.categoria = :categoria")
    List<Vacante> buscarVacantesPorSalarioYCategoria(
            @Param("minSalario") String minSalario,
            @Param("maxSalario") String maxSalario,
            @Param("categoria") String categoria
    );

    @Query("SELECT v FROM Vacante v WHERE " +
            "(v.titulo LIKE %:palabraClave% OR " +
            "v.empresa LIKE %:palabraClave% OR " +
            "v.descripcion LIKE %:palabraClave% OR " +
            "v.ubicacion LIKE %:palabraClave% OR " +
            "v.tipo LIKE %:palabraClave% OR " +
            "v.experiencia LIKE %:palabraClave% OR " +
            "v.estudio LIKE %:palabraClave% OR " +
            "v.correo LIKE %:palabraClave% OR " +
            "v.categoria LIKE %:palabraClave% OR " +
            "v.telefono LIKE %:palabraClave% OR " +
            "v.espacio_trabajo LIKE %:palabraClave%) " +
            "AND CAST(v.salario AS double) >= CAST(:minSalario AS double) " +
            "AND CAST(v.salario AS double) <= CAST(:maxSalario AS double) " +
            "AND v.categoria = :categoria")
    List<Vacante> buscarVacantesPorClaveSalarioYCategoria(
            @Param("palabraClave") String palabraClave,
            @Param("minSalario") String minSalario,
            @Param("maxSalario") String maxSalario,
            @Param("categoria") String categoria
    );

    @Query("SELECT v FROM Vacante v WHERE " +
            "(v.titulo LIKE %:palabraClave% OR " +
            "v.empresa LIKE %:palabraClave% OR " +
            "v.descripcion LIKE %:palabraClave% OR " +
            "v.ubicacion LIKE %:palabraClave% OR " +
            "v.tipo LIKE %:palabraClave% OR " +
            "v.experiencia LIKE %:palabraClave% OR " +
            "v.estudio LIKE %:palabraClave% OR " +
            "v.correo LIKE %:palabraClave% OR " +
            "v.telefono LIKE %:palabraClave% OR " +
            "v.categoria LIKE %:palabraClave% OR " +
            "v.espacio_trabajo LIKE %:palabraClave%) " +
            "AND CAST(v.salario AS double) >= CAST(:minSalario AS double) " +
            "AND CAST(v.salario AS double) <= CAST(:maxSalario AS double)")
    List<Vacante> buscarVacantesPorClaveSalario(
            @Param("palabraClave") String palabraClave,
            @Param("minSalario") String minSalario,
            @Param("maxSalario") String maxSalario
    );

    @Query("SELECT v FROM Vacante v WHERE " +
            "(UPPER(v.titulo) LIKE UPPER(CONCAT('%', :palabraClave, '%')) OR " +
            "UPPER(v.empresa) LIKE UPPER(CONCAT('%', :palabraClave, '%')) OR " +
            "UPPER(v.descripcion) LIKE UPPER(CONCAT('%', :palabraClave, '%')) OR " +
            "UPPER(v.ubicacion) LIKE UPPER(CONCAT('%', :palabraClave, '%')) OR " +
            "UPPER(v.tipo) LIKE UPPER(CONCAT('%', :palabraClave, '%')) OR " +
            "UPPER(v.experiencia) LIKE UPPER(CONCAT('%', :palabraClave, '%')) OR " +
            "UPPER(v.estudio) LIKE UPPER(CONCAT('%', :palabraClave, '%')) OR " +
            "UPPER(v.correo) LIKE UPPER(CONCAT('%', :palabraClave, '%')) OR " +
            "UPPER(v.categoria) LIKE UPPER(CONCAT('%', :palabraClave, '%')) OR " +
            "UPPER(v.telefono) LIKE UPPER(CONCAT('%', :palabraClave, '%')) OR " +
            "UPPER(v.espacio_trabajo) LIKE UPPER(CONCAT('%', :palabraClave, '%'))) " +
            "AND UPPER(v.categoria) = UPPER(:categoria)")
    List<Vacante> buscarVacantesPorClaveYCategoria(
            @Param("palabraClave") String palabraClave,
            @Param("categoria") String categoria
    );

    @Query("SELECT DISTINCT v.categoria FROM Vacante v")
    List<String> obtenerCategorias();

}