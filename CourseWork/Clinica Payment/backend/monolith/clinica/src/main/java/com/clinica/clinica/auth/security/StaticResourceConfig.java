package com.clinica.clinica.auth.security;

import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;
import org.springframework.context.annotation.Configuration;
import org.springframework.lang.NonNull;

@Configuration
public class StaticResourceConfig implements WebMvcConfigurer {
    @Override
    public void addResourceHandlers(@NonNull ResourceHandlerRegistry registry) {
        // Привязываем URL /medical_images/** к папке uploads/medical_images/ на диске
        registry.addResourceHandler("/medical_images/**")
                .addResourceLocations("file:uploads/medical_images/")
                .setCachePeriod(3600);  // Кеширование в секундах (по желанию)
    }
}
