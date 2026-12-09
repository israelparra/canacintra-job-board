package canacintraproyecto.servicio;

import canacintraproyecto.modelo.Vacante;
import canacintraproyecto.repositorio.VacanteRepositorio;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class VacanteServicio implements IVacanteServicio {

    @Autowired
    VacanteRepositorio vacanteRepositorio;

    @Override
    public Vacante crearVacante(Vacante vacante) {
        return vacanteRepositorio.save(vacante);
    }

    @Override
    public void eliminarVacante(Integer id) {
        vacanteRepositorio.deleteById(id);
    }

    @Override
    public Vacante actualizarVacante(Vacante vacante) {
        return vacanteRepositorio.save(vacante);
    }

    @Override
    public List<Vacante> obtenerVacantes() {
        return vacanteRepositorio.findAll();
    }

    public Page<Vacante> obtenerVacantesP(Pageable pageable) {
        return vacanteRepositorio.findAll(pageable);
    }

    @Override
    public Vacante obtenerVacantePorId(Integer id) {
        return vacanteRepositorio.findById(id).get();
    }



}