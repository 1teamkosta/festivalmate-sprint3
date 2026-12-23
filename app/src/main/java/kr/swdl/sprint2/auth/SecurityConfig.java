//package kr.swdl.sprint2.auth;
//
//import org.springframework.context.annotation.Bean;
//import org.springframework.context.annotation.Configuration;
//import org.springframework.security.config.annotation.web.builders.HttpSecurity;
//import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
//import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
//import org.springframework.security.web.SecurityFilterChain;
//
//@Configuration
//@EnableWebSecurity
//public class SecurityConfig {
//    @Bean
//    public SecurityFilterChain securityFilterChain(HttpSecurity http) {
//        http.csrf(csrf -> csrf.disable());
//
//        http.authorizeHttpRequests(auth ->
//                auth.requestMatchers("/admin/**").hasRole("ADMIN")
//                        .requestMatchers("/user/**").authenticated()
//                        .anyRequest().permitAll());
//
//        http.formLogin(form ->
//                form.loginPage("/loginView")
//                        .loginProcessingUrl("/login")
//                        .failureUrl("/loginView?error=true")
//                        .defaultSuccessUrl("/admin/dashboardView"));
//
//        http.exceptionHandling(exception -> exception
//                .accessDeniedPage("/loginView?denied=true"));
//
//        return http.build();
//    }
//
//    @Bean
//    public BCryptPasswordEncoder bCryptPasswordEncoder() {
//        return new BCryptPasswordEncoder();
//    }
//
//}
//

package kr.swdl.sprint2.auth;

import java.util.List;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

@Configuration
@EnableWebSecurity
public class SecurityConfig {
    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http.csrf(csrf -> csrf.disable());

        // 1. CORS 설정 연결
        http.cors(cors -> cors.configurationSource(corsConfigurationSource()));

        http.authorizeHttpRequests(auth ->
                auth.requestMatchers("/admin/**").hasRole("ADMIN")
                        // 2. 임시 테스트용 (로그인 연동 전까지만 허용, 연동 후 다시 authenticated()로 변경)
                        .requestMatchers("/user/**").permitAll() // 임시 개발·테스트용
                        .requestMatchers("/user/**").authenticated()
                        .anyRequest().permitAll());

        http.formLogin(form ->
                form.loginPage("/loginView")
                        .loginProcessingUrl("/login")
                        .failureUrl("/loginView?error=true")
                        .defaultSuccessUrl("/admin/dashboardView"));

        http.exceptionHandling(exception -> exception
                .accessDeniedPage("/loginView?denied=true"));

        return http.build();
    }

    // 3. CORS 허용 대상·메서드·헤더 설정
    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration config = new CorsConfiguration();
        config.setAllowedOrigins(List.of("http://localhost:5173"));
        config.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));
        config.setAllowedHeaders(List.of("*"));
        config.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);
        return source;
    }

    @Bean
    public BCryptPasswordEncoder bCryptPasswordEncoder() {
        return new BCryptPasswordEncoder();
    }
}

