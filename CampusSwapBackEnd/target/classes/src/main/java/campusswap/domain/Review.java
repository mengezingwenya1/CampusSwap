package campusswap.domain;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
public class Review {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private int rating;              // 1-5 stars
    private String comment;
    private LocalDateTime createdAt;

    // REVIEW → USER (N-1)
    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    // REVIEW → PRODUCT (N-1)
    @ManyToOne
    @JoinColumn(name = "product_id")
    private Products product;

    protected Review() {}

    private Review(Builder builder) {
        this.id = builder.id;
        this.rating = builder.rating;
        this.comment = builder.comment;
        this.createdAt = builder.createdAt;
        this.user = builder.user;
        this.product = builder.product;
    }

    // GETTERS
    public Long getId() { return id; }
    public int getRating() { return rating; }
    public String getComment() { return comment; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public User getUser() { return user; }
    public Products getProduct() { return product; }

    // BUILDER
    public static class Builder {
        private Long id;
        private int rating;
        private String comment;
        private LocalDateTime createdAt;
        private User user;
        private Products product;

        public Builder withId(Long id) { this.id = id; return this; }
        public Builder withRating(int rating) { this.rating = rating; return this; }
        public Builder withComment(String comment) { this.comment = comment; return this; }
        public Builder withCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; return this; }
        public Builder withUser(User user) { this.user = user; return this; }
        public Builder withProduct(Products product) { this.product = product; return this; }

        public Builder copy(Review review) {
            this.id = review.id;
            this.rating = review.rating;
            this.comment = review.comment;
            this.createdAt = review.createdAt;
            this.user = review.user;
            this.product = review.product;
            return this;
        }

        public Review build() {
            if (this.createdAt == null) {
                this.createdAt = LocalDateTime.now(); // Auto timestamp
            }
            return new Review(this);
        }
    }
}
