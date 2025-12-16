package campusswap.domain;

import jakarta.persistence.*;
import java.util.List;

@Entity
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String firstName;
    private String lastName;
    private String email;
    private String password;

    // USER → PRODUCTS (1-N)
    @OneToMany(mappedBy = "seller", cascade = CascadeType.ALL)
    private List<Products> sellingProducts;

    // USER → ORDERS (1-N)
    @OneToMany(mappedBy = "user", cascade = CascadeType.ALL)
    private List<Orders> orders;

    // USER → CART (1-N)
    @OneToMany(mappedBy = "user", cascade = CascadeType.ALL)
    private List<Cart> cartItems;

    // USER ROLE (optional admin)
    @Enumerated(EnumType.STRING)
    private AdminRole role;

    protected User() {}

    private User(Builder builder) {
        this.id = builder.id;
        this.firstName = builder.firstName;
        this.lastName = builder.lastName;
        this.email = builder.email;
        this.password = builder.password;
        this.role = builder.role;
    }

    // GETTERS
    public Long getId() { return id; }
    public String getFirstName() { return firstName; }
    public String getLastName() { return lastName; }
    public String getEmail() { return email; }
    public String getPassword() { return password; }
    public AdminRole getRole() { return role; }

    // BUILDER
    public static class Builder {
        private Long id;
        private String firstName;
        private String lastName;
        private String email;
        private String password;
        private AdminRole role;

        public Builder withId(Long id) { this.id = id; return this; }
        public Builder withFirstName(String firstName) { this.firstName = firstName; return this; }
        public Builder withLastName(String lastName) { this.lastName = lastName; return this; }
        public Builder withEmail(String email) { this.email = email; return this; }
        public Builder withPassword(String password) { this.password = password; return this; }
        public Builder withRole(AdminRole role) { this.role = role; return this; }

        public Builder copy(User user) {
            this.id = user.id;
            this.firstName = user.firstName;
            this.lastName = user.lastName;
            this.email = user.email;
            this.password = user.password;
            this.role = user.role;
            return this;
        }

        public User build() { return new User(this); }
    }
}
