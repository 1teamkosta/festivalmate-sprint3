package kr.swdl.sprint2.auth.jwt;

public interface JwtProperties {
    String SECRET_KEY = "festivalMate";
    int EX_TIME = 100000 * 30;
    String PRE_TOKEN = "Bearer ";
    String HEADER_TITLE = "Authorization";
}
