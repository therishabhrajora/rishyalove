
package com.rishabh.lovediary.controller;

import java.util.Map;

import javax.sql.DataSource;
import java.sql.Connection;
import java.sql.SQLException;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class HealthController {

    private final DataSource dataSource;

    public HealthController(DataSource dataSource) {
        this.dataSource = dataSource;
    }

    @GetMapping("/health")
    public Map<String, String> healthCheck() {

        try (Connection connection = dataSource.getConnection()) {

            boolean databaseConnected = connection.isValid(2);

            return Map.of(
                "application", "Love Diary Backend",
                "status", "UP",
                "database", databaseConnected ? "CONNECTED" : "DISCONNECTED"
            );

        } catch (SQLException exception) {

            return Map.of(
                "application", "Love Diary Backend",
                "status", "ERROR",
                "database", "DISCONNECTED"
            );
        }
    }
}
