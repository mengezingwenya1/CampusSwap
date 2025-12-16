package campusswap.service;

import campusswap.domain.User;
import campusswap.dto.UserUpdate;

import java.util.List;

public interface IUserService {
  User create(User user);
  User read(Long id);

  // FIX THIS
  User update(UserUpdate dto);

  List<User> getAll();
  User login(String email, String password);
}
