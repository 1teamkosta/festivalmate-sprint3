package kr.swdl.sprint2.util.properties;

import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "app.status")
public record Status(int hidden, int visible) {
}
