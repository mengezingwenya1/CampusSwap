package campusswap.repository;

import campusswap.domain.Cart;
import campusswap.domain.Products;
import campusswap.domain.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CartRepo extends JpaRepository<Cart, Long> {
    Cart findByUserAndProduct(User user, Products product);
    List<Cart> findByUser(User user);
}
