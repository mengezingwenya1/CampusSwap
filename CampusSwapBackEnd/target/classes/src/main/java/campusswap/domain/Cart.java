package campusswap.domain;

import jakarta.persistence.*;

@Entity
public class Cart {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // MANY CART ITEMS → ONE USER
    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    // MANY CART ITEMS → ONE PRODUCT
    @ManyToOne
    @JoinColumn(name = "product_id")
    private Products product;

    private int quantity;

    protected Cart() {}

    private Cart(Builder builder) {
        this.id = builder.id;
        this.user = builder.user;
        this.product = builder.product;
        this.quantity = builder.quantity;
    }

    // GETTERS
    public Long getId() { return id; }
    public User getUser() { return user; }
    public Products getProduct() { return product; }
    public int getQuantity() { return quantity; }

    public static class Builder {
        private Long id;
        private User user;
        private Products product;
        private int quantity;

        public Builder withId(Long id) { this.id = id; return this; }
        public Builder withUser(User user) { this.user = user; return this; }
        public Builder withProduct(Products product) { this.product = product; return this; }
        public Builder withQuantity(int quantity) { this.quantity = quantity; return this; }

        public Builder copy(Cart cart) {
            this.id = cart.id;
            this.user = cart.user;
            this.product = cart.product;
            this.quantity = cart.quantity;
            return this;
        }
        public Cart build() { return new Cart(this); }
    }
}
