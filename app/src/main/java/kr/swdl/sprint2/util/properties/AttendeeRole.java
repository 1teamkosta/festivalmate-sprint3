package kr.swdl.sprint2.util.properties;

import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "app.attendee-role")
public record AttendeeRole(int host, int guest) {
}
