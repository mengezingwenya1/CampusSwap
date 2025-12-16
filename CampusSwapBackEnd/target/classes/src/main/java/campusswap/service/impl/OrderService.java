package campusswap.service.impl;

import campusswap.domain.Cart;
import campusswap.domain.OrderItem;
import campusswap.domain.Orders;
import campusswap.domain.Products;
import campusswap.domain.User;
import campusswap.repository.CartRepo;
import campusswap.repository.OrderRepo;
import campusswap.repository.ProductsRepo;
import campusswap.repository.UserRepo;
import campusswap.service.IOrderService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class OrderService implements IOrderService {

    private final OrderRepo orderRepo;
    private final CartRepo cartRepo;
    private final ProductsRepo productsRepo;
    private final UserRepo userRepo;

    @Autowired
    public OrderService(OrderRepo orderRepo, CartRepo cartRepo, ProductsRepo productsRepo, UserRepo userRepo) {
        this.orderRepo = orderRepo;
        this.cartRepo = cartRepo;
        this.productsRepo = productsRepo;
        this.userRepo = userRepo;
    }

    // --- IService methods ---
    @Override
    public Orders create(Orders orders) {
        return orderRepo.save(orders);
    }

    @Override
    public Orders read(Long id) {
        return orderRepo.findById(id).orElse(null);
    }

    @Override
    public Orders update(Orders orders) {
        return orderRepo.save(orders);
    }

    // --- Custom methods ---
    @Override
    public Orders placeOrder(Long userId) {
        // fetch the user first
        User user = userRepo.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // fetch cart items for this user
        List<Cart> cartItems = cartRepo.findByUser(user);
        if (cartItems.isEmpty()) return null;

        // create order items
        List<OrderItem> orderItems = cartItems.stream()
                .map(item -> {
                    Products product = item.getProduct(); // <-- use relationship
                    if (product == null) return null;

                    return new OrderItem.Builder()
                            .withProduct(product)
                            .withQuantity(item.getQuantity())
                            .withPrice(product.getPrice())
                            .build();
                })
                .filter(i -> i != null)
                .collect(Collectors.toList());

        // calculate total
        double totalAmount = orderItems.stream()
                .mapToDouble(i -> i.getPrice() * i.getQuantity())
                .sum();

        // create order
        Orders order = new Orders.Builder()
                .withUser(user)
                .withItems(orderItems)
                .withTotalAmount(totalAmount)
                .withOrderDate(LocalDateTime.now())
                .build();

        Orders savedOrder = orderRepo.save(order);

        // clear cart
        cartRepo.deleteAll(cartItems);

        return savedOrder;
    }


    @Override
    public List<Orders> getOrdersByUser(Long userId) {
        return orderRepo.findByUserId(userId);
    }

    @Override
    public List<Orders> getAll() {
        return orderRepo.findAll();
    }
}
