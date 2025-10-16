// src/main/java/com/amiti/sms/config/CorsConfig.java
package com.amiti.sms.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class CorsConfig {

    @Bean
    public WebMvcConfigurer corsConfigurer() {
        return new WebMvcConfigurer() {
            @Override
            public void addCorsMappings(CorsRegistry registry) {
                registry.addMapping("/**")          // allow all endpoints
                        .allowedOrigins("http://localhost:3333") // allow frontend dev server
                        .allowedMethods("*");     // allow GET, POST, PUT, DELETE
            }
        };
    }
}
