package campusswap.service.impl;

import campusswap.domain.Cart;
import campusswap.domain.Products;
import campusswap.domain.User;
import campusswap.repository.CartRepo;
import campusswap.repository.ProductsRepo;
import campusswap.repository.UserRepo;
import campusswap.service.ICartService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CartService implements ICartService {

    private final CartRepo cartRepo;
    private final UserRepo userRepo;
    private final ProductsRepo productsRepo;

    @Autowired
    public CartService(CartRepo cartRepo, UserRepo userRepo, ProductsRepo productsRepo) {
        this.cartRepo = cartRepo;
        this.userRepo = userRepo;
        this.productsRepo = productsRepo;
    }

    @Override
    public Cart addToCart(Long userId, Long productId, int quantity) {
        User user = userRepo.findById(userId).orElse(null);
        Products product = productsRepo.findById(productId).orElse(null);
        if (user == null || product == null) return null;

        // Check if the item is already in cart
        Cart existing = cartRepo.findByUserAndProduct(user, product);
        if (existing != null) {
            existing = new Cart.Builder()
                    .copy(existing)
                    .withQuantity(existing.getQuantity() + quantity)
                    .build();
            return cartRepo.save(existing);
        }

        Cart cartItem = new Cart.Builder()
                .withUser(user)
                .withProduct(product)
                .withQuantity(quantity)
                .build();

        return cartRepo.save(cartItem);
    }

    @Override
    public List<Cart> getCartItems(Long userId) {
        User user = userRepo.findById(userId).orElse(null);
        if (user == null) return List.of();
        return cartRepo.findByUser(user);
    }

    @Override
    public Cart updateQuantity(Long cartId, int quantity) {
        Cart item = cartRepo.findById(cartId).orElse(null);
        if (item != null) {
            item = new Cart.Builder().copy(item).withQuantity(quantity).build();
            return cartRepo.save(item);
        }
        return null;
    }

    @Override
    public void removeItem(Long cartId) {
        cartRepo.deleteById(cartId);
    }
}
