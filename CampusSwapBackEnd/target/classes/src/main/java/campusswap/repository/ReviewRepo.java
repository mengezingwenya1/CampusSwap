package campusswap.repository;

import campusswap.domain.Review;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ReviewRepo extends JpaRepository<Review, Long> {


    List<Review> findByUserId(Long userId);
    List<Review> findByProductId(Long productId);
}
