package campusswap.domain;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
public class Message {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "sender_id", nullable = false)
    private User sender;

    @ManyToOne
    @JoinColumn(name = "receiver_id", nullable = false)
    private User receiver;

    @ManyToOne
    @JoinColumn(name = "product_id", nullable = true)
    private Products product;

    @Column(nullable = false)
    private String content;

    private LocalDateTime sentAt;

    protected Message() {} // 🔥 Required by JPA

    public Message(User sender, User receiver, Products product, String content, LocalDateTime sentAt) {
        this.sender = sender;
        this.receiver = receiver;
        this.product = product;
        this.content = content;
        this.sentAt = sentAt;
    }

    // GETTERS
    public Long getId() { return id; }
    public User getSender() { return sender; }
    public User getReceiver() { return receiver; }
    public Products getProduct() { return product; }
    public String getContent() { return content; }
    public LocalDateTime getSentAt() { return sentAt; }

    // BUILDER
    public static class Builder {
        private User sender;
        private User receiver;
        private Products product;
        private String content;
        private LocalDateTime sentAt;

        public Builder withSender(User sender) { this.sender = sender; return this; }
        public Builder withReceiver(User receiver) { this.receiver = receiver; return this; }
        public Builder withProduct(Products product) { this.product = product; return this; }
        public Builder withContent(String content) { this.content = content; return this; }
        public Builder withSentAt(LocalDateTime sentAt) { this.sentAt = sentAt; return this; }

        public Message build() {
            return new Message(sender, receiver, product, content, sentAt);
        }
    }
}
