package campusswap.service.impl;

import campusswap.domain.User;
import campusswap.dto.UserUpdate;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import campusswap.repository.UserRepo;
import campusswap.service.IUserService;

import java.util.List;

@Service
public class UserService implements IUserService {

    private UserRepo userrepo;
    @Autowired

     public UserService (UserRepo userrepo) {
        this.userrepo = userrepo;
    }

    @Override
    public User create(User user) {
        return this.userrepo.save(user);
    }

    @Override
    public User read(Long id) {
        return this.userrepo.findById(id).orElse(null);
    }

    @Override
    public User update(UserUpdate dto) {
        User existing = userrepo.findById(dto.getId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        User updated = new User.Builder()
                .copy(existing)
                .withFirstName(dto.getFirstName() != null ? dto.getFirstName() : existing.getFirstName())
                .withLastName(dto.getLastName() != null ? dto.getLastName() : existing.getLastName())
                .withEmail(dto.getEmail() != null ? dto.getEmail() : existing.getEmail())
                .build();

        return userrepo.save(updated);
    }
    @Override
    public List<User> getAll() {
        return this.userrepo.findAll();
    }

    @Override
    public User login(String email, String password) {
        User user = userrepo.findByEmail(email); // <-- FIXED

        if (user == null) {
            return null; // email does not exist
        }

        if (!user.getPassword().equals(password)) {
            return null; // wrong password
        }

        return user; // success
    }

}



