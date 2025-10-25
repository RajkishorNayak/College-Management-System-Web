package cms1.cms.controller;

import cms1.cms.service.DatabaseConnectionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class DatabaseConnectionController {

    @Autowired
    private DatabaseConnectionService databaseConnectionService;

    @GetMapping("/db-connection-status")
    public String getDatabaseConnectionStatus() {
        boolean isConnected = databaseConnectionService.isDatabaseConnected();
        if (isConnected) {
            return "Database is connected";
        } else {
            return "Database is NOT connected";
        }
    }
}
