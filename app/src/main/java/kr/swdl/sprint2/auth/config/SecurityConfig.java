package kr.swdl.sprint2.auth.config;

import kr.swdl.sprint2.auth.GoogleOAuth2SuccessHandler;
import kr.swdl.sprint2.auth.service.UserLoginService;
import kr.swdl.sprint2.auth.filter.JwtAuthenticationFilter;
import kr.swdl.sprint2.auth.filter.JwtBasicAuthenticationFilter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.annotation.Order;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.HttpStatusEntryPoint;
import org.springframework.web.filter.CorsFilter;

@Configuration
@EnableWebSecurity
public class SecurityConfig {
    @Autowired
    private CorsFilter corsFilter;


    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration authenticationConfiguration) throws Exception {
        return authenticationConfiguration.getAuthenticationManager();
    }

    @Bean
    @Order(1)
    public SecurityFilterChain securityFilterChain(HttpSecurity http) {
        http.securityMatcher("/admin/**", "/loginView", "/css/**", "/js/**", "/", "/logout");
        http.csrf(csrf -> csrf.disable());

        http.authorizeHttpRequests(auth ->
                auth.requestMatchers("/admin/**").hasRole("ADMIN")
                        .anyRequest().permitAll());

        http.formLogin(form ->
                form.loginPage("/loginView")
                        .loginProcessingUrl("/admin/login")
                        .failureUrl("/loginView?error=true")
                        .defaultSuccessUrl("/admin/dashboardView"));

        http.exceptionHandling(exception -> exception
                .accessDeniedPage("/loginView?denied=true"));

        return http.build();
    }

    @Bean
    @Order(2)
    public SecurityFilterChain userSecurityFilterChain(HttpSecurity http, AuthenticationManager am, UserLoginService userLoginService){
        http.csrf(csrf -> csrf.disable());

        http.sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS));
        http.addFilter(corsFilter);
        http.addFilter(new JwtAuthenticationFilter(am));
        http.addFilter(new JwtBasicAuthenticationFilter(am, userLoginService));

        http.authorizeHttpRequests(auth ->
                auth.requestMatchers("/user/**").hasRole("USER")
                        .anyRequest().permitAll());

        http.oauth2Login( oauth2Login ->
                oauth2Login.successHandler(new GoogleOAuth2SuccessHandler()));

        http.exceptionHandling(exception -> exception
                .authenticationEntryPoint(new HttpStatusEntryPoint(HttpStatus.UNAUTHORIZED)));

        return http.build();
    }



    @Bean
    public BCryptPasswordEncoder bCryptPasswordEncoder() {
        return new BCryptPasswordEncoder();
    }
}
