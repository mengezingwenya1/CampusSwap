package campusswap.controller;

import campusswap.domain.Cart;
import campusswap.service.ICartService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173, http://localhost:5174")
@RestController
@RequestMapping("/cart")
public class CartController {

    private final ICartService cartService;

    @Autowired
    public CartController(ICartService cartService) {
        this.cartService = cartService;
    }

    @PostMapping("/add")
    public Cart addToCart(@RequestParam Long userId,
                          @RequestParam Long productId,
                          @RequestParam int quantity) {
        return cartService.addToCart(userId, productId, quantity);
    }

    @GetMapping("/user/{userId}")
    public List<Cart> getUserCart(@PathVariable Long userId) {
        return cartService.getCartItems(userId);
    }

    @PutMapping("/update/{cartId}")
    public Cart updateQuantity(@PathVariable Long cartId,
                               @RequestParam int quantity) {
        return cartService.updateQuantity(cartId, quantity);
    }

    @DeleteMapping("/remove/{cartId}")
    public void removeItem(@PathVariable Long cartId) {
        cartService.removeItem(cartId);
    }
}
