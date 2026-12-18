package kr.swdl.sprint2.util.properties;

import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "app.progress-status")
public record ProgressStatus(int closed, int progress, int upcomming) {}
