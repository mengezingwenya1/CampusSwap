package campusswap.controller;

import campusswap.domain.User;
import campusswap.dto.UserUpdate;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import campusswap.service.IUserService;


@CrossOrigin(origins = "http://localhost:5173, http://localhost:5174")
@RestController
@RequestMapping("/user")
public class UserController {
    private IUserService userService;

    @Autowired
    public UserController(IUserService userService) {
        this.userService = userService;
    }
    @PostMapping("/create")
    public User createUser(@RequestBody User user) {
        return  userService.create(user);
    }
    @GetMapping("/read/{id}")
    public User readUser(@PathVariable Long id) {
        return userService.read(id);
    }
    @PutMapping("/user/update")
    public ResponseEntity<?> updateUser(@RequestBody UserUpdate dto) {
        return ResponseEntity.ok(userService.update(dto));
    }

    @GetMapping("/all")
    public Iterable<User> getAllUsers() {
        return userService.getAll();
    }

    @PostMapping("/login")
    public User loginUser(@RequestBody User user) {
        return userService.login(user.getEmail(), user.getPassword());
    }


}
