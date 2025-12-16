package campusswap.repository;
import campusswap.domain.Products;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;


public interface ProductsRepo extends JpaRepository<Products, Long> {

    List<Products> findBySellerId(Long sellerId);
}
