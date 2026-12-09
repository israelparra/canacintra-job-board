package canacintraproyecto.servicio;


import canacintraproyecto.modelo.Vacante;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface IVacanteServicio{

    public Vacante crearVacante(Vacante vacante);

    public void eliminarVacante(Integer id);

    public Vacante actualizarVacante(Vacante vacante);

    public List<Vacante> obtenerVacantes();

    public Page<Vacante> obtenerVacantesP(Pageable pageable);

    public Vacante obtenerVacantePorId(Integer id);


}
