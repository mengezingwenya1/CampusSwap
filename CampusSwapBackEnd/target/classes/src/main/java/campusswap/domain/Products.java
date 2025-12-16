package campusswap.domain;

import jakarta.persistence.*;

@Entity
public class Products {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String description;
    private double price;
    private String category;
    private String imageUrl;

    // MANY PRODUCTS → ONE USER (SELLER)
    @ManyToOne
    @JoinColumn(name = "seller_id")
    private User seller;

    protected Products() {}

    private Products(Builder builder) {
        this.id = builder.id;
        this.name = builder.name;
        this.description = builder.description;
        this.price = builder.price;
        this.category = builder.category;
        this.imageUrl = builder.imageUrl;
        this.seller = builder.seller;
    }

    // GETTERS
    public Long getId() { return id; }
    public String getName() { return name; }
    public String getDescription() { return description; }
    public double getPrice() { return price; }
    public String getCategory() { return category; }
    public String getImageUrl() { return imageUrl; }
    public User getSeller() { return seller; }

    public static class Builder {
        private Long id;
        private String name;
        private String description;
        private double price;
        private String category;
        private String imageUrl;
        private User seller;

        public Builder withId(Long id) { this.id = id; return this; }
        public Builder withName(String name) { this.name = name; return this; }
        public Builder withDescription(String description) { this.description = description; return this; }
        public Builder withPrice(double price) { this.price = price; return this; }
        public Builder withCategory(String category) { this.category = category; return this; }
        public Builder withImageUrl(String imageUrl) { this.imageUrl = imageUrl; return this; }
        public Builder withSeller(User seller) { this.seller = seller; return this; }

        public Builder copy(Products product) {
            this.id = product.id;
            this.name = product.name;
            this.description = product.description;
            this.price = product.price;
            this.category = product.category;
            this.imageUrl = product.imageUrl;
            this.seller = product.seller;
            return this;
        }

        public Products build() { return new Products(this); }
    }
}
