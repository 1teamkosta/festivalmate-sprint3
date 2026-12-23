package kr.swdl.sprint2.auth.filter;

import com.auth0.jwt.JWT;
import com.auth0.jwt.algorithms.Algorithm;
import com.auth0.jwt.exceptions.JWTVerificationException;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import kr.swdl.sprint2.auth.JwtProperties;
import kr.swdl.sprint2.auth.UserLoginDetail;
import kr.swdl.sprint2.auth.service.UserLoginService;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.web.authentication.www.BasicAuthenticationFilter;

import java.io.IOException;

public class JwtBasicAuthenticationFilter extends BasicAuthenticationFilter {
    private UserLoginService userLoginService;

    public JwtBasicAuthenticationFilter(AuthenticationManager authenticationManager, UserLoginService userLoginService) {
        super(authenticationManager);
        this.userLoginService = userLoginService;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain chain) throws IOException, ServletException {
        String jwtHeader = request.getHeader(JwtProperties.HEADER_TITLE);

        if(jwtHeader == null || !(jwtHeader.trim().startsWith(JwtProperties.PRE_TOKEN))) {
            chain.doFilter(request, response);
            return;
        }

        jwtHeader = jwtHeader.replace(JwtProperties.PRE_TOKEN, "");

        try {
            String userId = JWT.require(Algorithm.HMAC256(JwtProperties.SECRET_KEY))
                    .build().verify(jwtHeader).getSubject();

            if(userId != null){
                UserLoginDetail details = (UserLoginDetail) userLoginService.loadUserByUsername(userId);
                Authentication auth = new UsernamePasswordAuthenticationToken(details, null, details.getAuthorities());
                SecurityContextHolder.getContext().setAuthentication(auth);
            }
        } catch (JWTVerificationException e) {
            SecurityContextHolder.clearContext();
        }

        chain.doFilter(request, response);
    }
}
