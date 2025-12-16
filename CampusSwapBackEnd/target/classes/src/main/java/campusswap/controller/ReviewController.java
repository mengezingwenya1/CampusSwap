package campusswap.controller;

import campusswap.domain.Review;
import campusswap.service.IReviewService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@CrossOrigin(origins = "http://localhost:5173, http://localhost:5174")
@RestController
@RequestMapping("/reviews")
public class ReviewController {

    private final IReviewService reviewService;

    @Autowired
    public ReviewController(IReviewService reviewService) {
        this.reviewService = reviewService;
    }

    // --- CREATE ---
    @PostMapping("/create")
    public Review create(@RequestBody Review review) {
        return reviewService.create(review);
    }

    // --- READ BY ID ---
    @GetMapping("/{id}")
    public Review read(@PathVariable Long id) {
        return reviewService.read(id);
    }

    // --- UPDATE ---
    @PutMapping("/update")
    public Review update(@RequestBody Review review) {
        return reviewService.update(review);
    }

    // --- GET REVIEWS BY USER ---
    @GetMapping("/user/{userId}")
    public List<Review> getByUser(@PathVariable Long userId) {
        return reviewService.getReviewsByUser(userId);
    }

    // --- GET REVIEWS BY PRODUCT ---
    @GetMapping("/product/{productId}")
    public List<Review> getByProduct(@PathVariable Long productId) {
        return reviewService.getReviewsByProduct(productId);
    }
}
