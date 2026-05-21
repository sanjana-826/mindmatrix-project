package com.mindmatrix.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

/**
 * CORS Configuration — allows the frontend (running from file:// or a different port)
 * to make API calls to this backend.
 * 
 * Without this, browsers would block requests from the frontend to the backend
 * due to the Same-Origin Policy.
 */
@Configuration
public class WebConfig implements WebMvcConfigurer {

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")          // Apply to all /api/ endpoints
                .allowedOrigins("*")             // Allow all origins (including file://)
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                .allowedHeaders("*")
                .maxAge(3600);                   // Cache preflight for 1 hour
    }
}
