package campusswap.service;

import campusswap.domain.Cart;

import java.util.List;

public interface ICartService {

    Cart addToCart(Long userId, Long productId, int quantity);

    List<Cart> getCartItems(Long userId);

    Cart updateQuantity(Long cartId, int quantity);

    void removeItem(Long cartId);
}
