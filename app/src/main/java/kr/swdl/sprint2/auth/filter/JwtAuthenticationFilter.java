package kr.swdl.sprint2.auth.filter;

import com.auth0.jwt.JWT;
import com.auth0.jwt.algorithms.Algorithm;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import kr.swdl.sprint2.auth.JwtProperties;
import kr.swdl.sprint2.auth.UserLoginDetail;
import kr.swdl.sprint2.auth.AccountRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import tools.jackson.databind.ObjectMapper;

import java.io.IOException;
import java.util.Date;

@RequiredArgsConstructor
public class JwtAuthenticationFilter extends UsernamePasswordAuthenticationFilter {
    private final AuthenticationManager authenticationManager;

    @Override
    public Authentication attemptAuthentication(HttpServletRequest request, HttpServletResponse response) throws AuthenticationException {
        try {
            ObjectMapper om = new ObjectMapper();
            AccountRequest user = om.readValue(request.getInputStream(), AccountRequest.class);

            UsernamePasswordAuthenticationToken token = new UsernamePasswordAuthenticationToken(user.getId(), user.getPassword());
            return authenticationManager.authenticate(token);
        } catch(IOException e) {
            e.printStackTrace();
            return null;
        }

    }

    @Override
    protected void successfulAuthentication(HttpServletRequest request, HttpServletResponse response, FilterChain chain, Authentication authResult) throws IOException, ServletException {
        UserLoginDetail userLoginDetail = (UserLoginDetail) authResult.getPrincipal();
        String jwtToken = JWT.create().withSubject(userLoginDetail.getUsername())
                .withExpiresAt(new Date(System.currentTimeMillis() + JwtProperties.EX_TIME))
                .sign(Algorithm.HMAC256(JwtProperties.SECRET_KEY));

        response.addHeader(JwtProperties.HEADER_TITLE, JwtProperties.PRE_TOKEN + jwtToken);
    }
}
