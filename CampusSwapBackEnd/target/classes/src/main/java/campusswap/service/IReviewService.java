package campusswap.service;

import campusswap.domain.Review;

import java.util.List;

public interface IReviewService extends IService<Review, Long> {
    List<Review> getReviewsByUser(Long userId);
    List<Review> getReviewsByProduct(Long productId);
}
