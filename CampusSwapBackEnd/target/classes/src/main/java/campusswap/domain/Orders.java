package campusswap.domain;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.List;

@Entity
public class Orders {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // MANY ORDERS → ONE USER
    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    private double totalAmount;
    private LocalDateTime orderDate;


    private String status;

    // ONE ORDER → MANY ITEMS
    @OneToMany(cascade = CascadeType.ALL)
    @JoinColumn(name = "order_id")
    private List<OrderItem> items;

    protected Orders() {}

    private Orders(Builder builder) {
        this.id = builder.id;
        this.user = builder.user;
        this.totalAmount = builder.totalAmount;
        this.orderDate = builder.orderDate;
        this.status = builder.status;
        this.items = builder.items;
    }


    public Long getId() { return id; }
    public User getUser() { return user; }
    public double getTotalAmount() { return totalAmount; }
    public LocalDateTime getOrderDate() { return orderDate; }
    public String getStatus() { return status; }
    public List<OrderItem> getItems() { return items; }


    public void setStatus(String status) {
        this.status = status;
    }

    // BUILDER CLASS
    public static class Builder {
        private Long id;
        private User user;
        private double totalAmount;
        private LocalDateTime orderDate;
        private String status;
        private List<OrderItem> items;

        public Builder withId(Long id) { this.id = id; return this; }
        public Builder withUser(User user) { this.user = user; return this; }
        public Builder withTotalAmount(double totalAmount) { this.totalAmount = totalAmount; return this; }
        public Builder withOrderDate(LocalDateTime orderDate) { this.orderDate = orderDate; return this; }


        public Builder withStatus(String status) {
            this.status = status;
            return this;
        }

        public Builder withItems(List<OrderItem> items) { this.items = items; return this; }

        public Builder copy(Orders order) {
            this.id = order.id;
            this.user = order.user;
            this.totalAmount = order.totalAmount;
            this.orderDate = order.orderDate;
            this.status = order.status;
            this.items = order.items;
            return this;
        }

        public Orders build() {
            return new Orders(this);
        }
    }
}
