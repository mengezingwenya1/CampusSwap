package campusswap.controller;

import campusswap.domain.Products;
import campusswap.domain.User;
import campusswap.dto.ProductRequest;
import campusswap.repository.UserRepo;
import campusswap.service.IProductsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;

@CrossOrigin(origins = "http://localhost:5173, http://localhost:5174")
@RestController
@RequestMapping("/products")
public class ProductsController {
    private final IProductsService productsService;
    private final UserRepo userRepo;  // ✅ Add this

    @Autowired
    public ProductsController(IProductsService productsService, UserRepo userRepo) {
        this.productsService = productsService;
        this.userRepo = userRepo;  // ✅ Inject it
    }
    @PostMapping("/create")
    public Products createProduct(@RequestBody ProductRequest request) {
        User seller = userRepo.findById(request.getSellerId())
                .orElseThrow(() -> new RuntimeException("Seller not found"));

        Products product = new Products.Builder()
                .withName(request.getName())
                .withDescription(request.getDescription())
                .withPrice(request.getPrice())
                .withCategory(request.getCategory())
                .withImageUrl(request.getImageUrl())
                .withSeller(seller)
                .build();

        return productsService.create(product, seller);
    }

    @GetMapping("/read/{id}")
    public Products readProduct(@PathVariable Long id) {
        return productsService.read(id);
    }

    @PutMapping("/update")
    public Products updateProduct(@RequestBody Products product) {
        return productsService.update(product);
    }

    @GetMapping("/all")
    public List<Products> getAllProducts() {
        return productsService.getAllProducts();
    }

    @GetMapping("/user/{sellerId}")
    public List<Products> getUserProducts(@PathVariable Long sellerId) {
        return productsService.getProductsByUser(sellerId);
    }

    @PostMapping("/upload")
    public String uploadProductImage(@RequestParam("file") MultipartFile file) throws IOException {
        String uploadDir = "uploads/"; // folder in your project or server
        Path path = Paths.get(uploadDir + file.getOriginalFilename());
        Files.createDirectories(path.getParent());
        Files.write(path, file.getBytes());

        return "/uploads/" + file.getOriginalFilename(); // URL to save in product.imageUrl
    }

}
