package cms1.cms.service;

import javax.sql.DataSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.sql.Connection;

@Service
public class DatabaseConnectionService {

    @Autowired
    private DataSource dataSource;

    /**
     * Checks if the database connection is valid.
     * @return true if connection is valid, false otherwise
     */
    public boolean isDatabaseConnected() {
        try (Connection connection = dataSource.getConnection()) {
            return connection.isValid(2); // timeout 2 seconds
        } catch (Exception e) {
            return false;
        }
    }
}
