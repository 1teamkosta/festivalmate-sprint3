package kr.swdl.sprint2.util.properties;

import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "app.review")
public record Review(int dislike, int like) {
}
