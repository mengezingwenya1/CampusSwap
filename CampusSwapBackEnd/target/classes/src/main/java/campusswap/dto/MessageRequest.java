package campusswap.dto;

public class MessageRequest {
    private Long productId;
    private Long senderId;
    private Long receiverId;
    private String content;

    protected MessageRequest() {}

    public MessageRequest(Long productId, Long senderId, String content,  Long receiverId) {
        this.productId = productId;
        this.senderId = senderId;
        this.content = content;
        this.receiverId = receiverId;
    }

    // GETTERS
    public Long getProductId() {
        return productId;
    }

    public Long getSenderId() {
        return senderId;
    }
    public Long getReceiverId() {
        return receiverId;
    }

    public String getContent() {
        return content;
    }

    // SETTERS (THIS IS WHAT'S MISSING!)
    public void setProductId(Long productId) {
        this.productId = productId;
    }

    public void setSenderId(Long senderId) {
        this.senderId = senderId;
    }
    public void setReceiverId(Long receiverId) {
        this.receiverId = receiverId;
    }

    public void setContent(String content) {
        this.content = content;
    }
}