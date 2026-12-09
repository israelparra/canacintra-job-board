package canacintraproyecto.security;

import canacintraproyecto.security.filters.JwtAuthenticationFilter;
import canacintraproyecto.security.filters.JwtAuthorizationFilter;
import canacintraproyecto.security.jwt.JwtUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.builders.AuthenticationManagerBuilder;
import org.springframework.security.config.annotation.method.configuration.EnableGlobalMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;


@Configuration
@EnableGlobalMethodSecurity(prePostEnabled = true)
public class SecurityConfig {


    @Autowired
    JwtUtils jwtUtils;

    @Autowired
    UserDetailsService userDetailsService;

    @Autowired
    JwtAuthorizationFilter authorizationFilter;

    //MANEJA LOS ENDPOINTS QUE VAN A ESTAR AUTORIZADOS O NO
    @Bean
    SecurityFilterChain securityFilterChain(HttpSecurity httpSecurity, AuthenticationManager authenticationManager) throws Exception {

        JwtAuthenticationFilter jwtAuthenticationFilter = new JwtAuthenticationFilter(jwtUtils);
        jwtAuthenticationFilter.setAuthenticationManager(authenticationManager);
        jwtAuthenticationFilter.setFilterProcessesUrl("/login");

        return httpSecurity
                .cors().and()
                .csrf(config -> config.disable())
                .authorizeHttpRequests(auth -> {

                    auth.requestMatchers("/hello").permitAll();
                    auth.requestMatchers("/login").permitAll();
                    auth.requestMatchers("/authenticate").permitAll();
                    auth.requestMatchers("/createUser").permitAll();
                    auth.requestMatchers("/solicitud/crear").permitAll();
                    auth.requestMatchers("/admin/obtenerPorIdDTO").hasRole("ADMIN");
                    auth.requestMatchers("/admin/solicitudes").hasRole("ADMIN");
                    auth.requestMatchers("/admin/actualizar").hasRole("ADMIN");
                    auth.requestMatchers("/admin/crear").hasRole("ADMIN");
                    auth.requestMatchers("/admin/obtenerP").hasRole("ADMIN");
                    auth.requestMatchers("/admin/obtener").hasRole("ADMIN");
                    auth.requestMatchers("/admin/eliminar").hasRole("ADMIN");
                    auth.requestMatchers("/solicitud/eliminar").hasRole("ADMIN");
                    auth.requestMatchers("/admin/buscarPorSalarioYCategoria/{rangoSalario}/{categoria}").permitAll();
                    auth.requestMatchers("/admin/buscarPorRangoSalario/{rangoSalario}").permitAll();
                    auth.requestMatchers("/admin/buscarVacantes/{palabraClave}").permitAll();
                    auth.requestMatchers("/admin/buscarVacantesCategoria/{categoria}").permitAll();
                    auth.requestMatchers("/evento/upload").permitAll();
                    auth.requestMatchers("/evento/obtenerEventos").permitAll();
                    auth.requestMatchers("/evento/obtenerEvento/{id}").hasRole("ADMIN");
                    auth.requestMatchers("/evento/actualizarEvento/{id}").hasRole("ADMIN");
                    auth.requestMatchers("/evento/eliminarEvento/{id}").hasRole("ADMIN");
                    auth.requestMatchers("/evento/upload").hasRole("ADMIN");


                    auth.requestMatchers("/admin/obtenerDTO").permitAll();
                    auth.requestMatchers("/admin/obtenerCategorias").permitAll();

                    // Restrict access to all remaining URLs
                    auth.anyRequest().authenticated();
                })
                .sessionManagement(session -> {
                    session.sessionCreationPolicy(SessionCreationPolicy.STATELESS);
                })
                .addFilter(jwtAuthenticationFilter)
                .addFilterBefore(authorizationFilter, UsernamePasswordAuthenticationFilter.class)
                .build();
    }



    @Bean
    PasswordEncoder passwordEncoder(){
        return new BCryptPasswordEncoder();
    }

    @Bean
    AuthenticationManager authenticationManager(HttpSecurity httpSecurity, PasswordEncoder passwordEncoder) throws Exception {
        return httpSecurity.getSharedObject(AuthenticationManagerBuilder.class)
                .userDetailsService(userDetailsService)
                .passwordEncoder(passwordEncoder)
                .and().build();
    }


    public static void main (String[] args){
        System.out.println(new BCryptPasswordEncoder().encode("1234"));
    }



}
