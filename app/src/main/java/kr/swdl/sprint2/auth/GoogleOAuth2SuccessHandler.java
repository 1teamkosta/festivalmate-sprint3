package kr.swdl.sprint2.auth;


import com.auth0.jwt.JWT;
import com.auth0.jwt.algorithms.Algorithm;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.core.Authentication;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;

import java.io.IOException;
import java.util.Date;

public class GoogleOAuth2SuccessHandler implements AuthenticationSuccessHandler {
    @Override
    public void onAuthenticationSuccess(HttpServletRequest request, HttpServletResponse response, Authentication authentication) throws IOException, ServletException {
        UserLoginDetail userLoginDetail = (UserLoginDetail) authentication.getPrincipal();

        String jwtToken = JWT.create().withSubject(userLoginDetail.getUsername())
                .withExpiresAt(new Date(System.currentTimeMillis() + JwtProperties.EX_TIME))
                .sign(Algorithm.HMAC256(JwtProperties.SECRET_KEY));

        response.sendRedirect("http://localhost:5173/user/oauth#token=" + jwtToken);
    }
}
