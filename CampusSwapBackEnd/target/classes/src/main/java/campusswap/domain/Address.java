package campusswap.domain;

import jakarta.persistence.*;

@Entity
public class Address {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String street;
    private String city;
    private String province;
    private String postalCode;

    // USER → ADDRESS (Many addresses per user if needed)
    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    protected Address() {}

    private Address(Builder builder) {
        this.id = builder.id;
        this.street = builder.street;
        this.city = builder.city;
        this.province = builder.province;
        this.postalCode = builder.postalCode;
        this.user = builder.user;
    }

    // GETTERS
    public Long getId() { return id; }
    public String getStreet() { return street; }
    public String getCity() { return city; }
    public String getProvince() { return province; }
    public String getPostalCode() { return postalCode; }
    public User getUser() { return user; }

    // BUILDER
    public static class Builder {
        private Long id;
        private String street;
        private String city;
        private String province;
        private String postalCode;
        private User user;

        public Builder withId(Long id) { this.id = id; return this; }
        public Builder withStreet(String street) { this.street = street; return this; }
        public Builder withCity(String city) { this.city = city; return this; }
        public Builder withProvince(String province) { this.province = province; return this; }
        public Builder withPostalCode(String postalCode) { this.postalCode = postalCode; return this; }
        public Builder withUser(User user) { this.user = user; return this; }

        public Builder copy(Address address) {
            this.id = address.id;
            this.street = address.street;
            this.city = address.city;
            this.province = address.province;
            this.postalCode = address.postalCode;
            this.user = address.user;
            return this;
        }

        public Address build() { return new Address(this); }
    }
}
