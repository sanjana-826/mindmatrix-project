package com.mindmatrix;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * MindMatrix Application — Main entry point.
 * 
 * This starts the Spring Boot server on port 8080.
 * All REST APIs will be available at http://localhost:8080/api/...
 * H2 Database console at http://localhost:8080/h2-console
 */
@SpringBootApplication
public class MindMatrixApplication {

    public static void main(String[] args) {
        SpringApplication.run(MindMatrixApplication.class, args);
        System.out.println("============================================");
        System.out.println("  MindMatrix Backend is RUNNING!");
        System.out.println("  API:        http://localhost:8080/api");
        System.out.println("  H2 Console: http://localhost:8080/h2-console");
        System.out.println("============================================");
    }
}
