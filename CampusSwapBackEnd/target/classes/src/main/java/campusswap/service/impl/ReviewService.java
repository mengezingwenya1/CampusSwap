package campusswap.service.impl;

import campusswap.domain.Review;
import campusswap.repository.ReviewRepo;
import campusswap.service.IReviewService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ReviewService implements IReviewService {

    private final ReviewRepo reviewRepo;

    @Autowired
    public ReviewService(ReviewRepo reviewRepo) {
        this.reviewRepo = reviewRepo;
    }

    // --- Generic CRUD (from IService) ---
    @Override
    public Review create(Review review) {
        return reviewRepo.save(review);
    }

    @Override
    public Review read(Long id) {
        return reviewRepo.findById(id).orElse(null);
    }

    @Override
    public Review update(Review review) {
        return reviewRepo.save(review);
    }

    // --- Custom Methods ---
    @Override
    public List<Review> getReviewsByUser(Long userId) {
        return reviewRepo.findByUserId(userId);
    }

    @Override
    public List<Review> getReviewsByProduct(Long productId) {
        return reviewRepo.findByProductId(productId);
    }
}
