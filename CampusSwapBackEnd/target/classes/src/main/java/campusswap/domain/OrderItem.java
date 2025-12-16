package campusswap.domain;

import jakarta.persistence.*;

@Entity
public class OrderItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "product_id")
    private Products product;

    private int quantity;
    private double price;

    protected OrderItem() {}

    private OrderItem(Builder builder) {
        this.id = builder.id;
        this.product = builder.product;
        this.quantity = builder.quantity;
        this.price = builder.price;
    }

    // GETTERS
    public Long getId() { return id; }
    public Products getProduct() { return product; }
    public int getQuantity() { return quantity; }
    public double getPrice() { return price; }

    // 🔧 BUILDER CLASS
    public static class Builder {
        private Long id;
        private Products product;
        private int quantity;
        private double price;

        public Builder withId(Long id) { this.id = id; return this; }
        public Builder withProduct(Products product) { this.product = product; return this; }
        public Builder withQuantity(int quantity) { this.quantity = quantity; return this; }
        public Builder withPrice(double price) { this.price = price; return this; }

        public Builder copy(OrderItem item) {
            this.id = item.id;
            this.product = item.product;
            this.quantity = item.quantity;
            this.price = item.price;
            return this;
        }

        public OrderItem build() {
            return new OrderItem(this);
        }
    }
}
