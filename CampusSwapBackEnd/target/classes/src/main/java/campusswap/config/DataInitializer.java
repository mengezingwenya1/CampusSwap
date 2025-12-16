package campusswap.config;

import campusswap.domain.AdminRole;
import campusswap.domain.User;
import campusswap.repository.UserRepo;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    private final UserRepo userRepo;

    public DataInitializer(UserRepo userRepo) {
        this.userRepo = userRepo;
    }

    @Override
    public void run(String... args) throws Exception {
        // Check if admin already exists
        User existingAdmin = userRepo.findByEmail("admin@campus.com");
        if (existingAdmin == null) {
            User admin = new User.Builder()
                    .withFirstName("Admin")
                    .withLastName("User")
                    .withEmail("admin@campus.com")
                    .withPassword("admin123")
                    .withRole(AdminRole.SUPER_ADMIN)
                    .build();
            userRepo.save(admin);
            System.out.println("Admin user initialized.");
        }

    }
}
