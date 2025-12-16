package campusswap.dto;

public class ProductRequest {
    private String name;
    private String description;
    private double price;
    private String category;
    private String imageUrl;
    private Long sellerId; // add this


    protected ProductRequest() {

    }
    public ProductRequest(String name, String description, double price, String category, String imageUrl, Long sellerId) {
        this.name = name;
        this.description = description;
        this.price = price;
        this.category = category;
        this.imageUrl = imageUrl;
        this.sellerId = sellerId;
    }

    public String getName() {
        return name;
    }

    public String getDescription() {
        return description;
    }

    public double getPrice() {
        return price;
    }

    public String getCategory() {
        return category;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public Long getSellerId() {
        return sellerId;
    }

    public void setName(String name) {
        this.name = name;
    }

    public void setSellerId(Long sellerId) {
        this.sellerId = sellerId;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public void setPrice(double price) {
        this.price = price;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }

    public void setCategory(String category) {
        this.category = category;
    }
    // getters + setters
}

