package campusswap.controller;

import campusswap.domain.Orders;
import campusswap.service.IOrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:5174"})
@RestController
@RequestMapping("/orders")
public class OrdersController {

    private final IOrderService orderService;

    @Autowired
    public OrdersController(IOrderService orderService) {
        this.orderService = orderService;
    }

    @PostMapping("/place/{userId}")
    public Orders placeOrder(@PathVariable Long userId) {
        return orderService.placeOrder(userId);
    }

    @GetMapping("/user/{userId}")
    public List<Orders> getOrdersByUser(@PathVariable Long userId) {
        return orderService.getOrdersByUser(userId);
    }

    @GetMapping("/read/{id}")
    public Orders readOrder(@PathVariable Long id) {
        return orderService.read(id);
    }

    @PutMapping("/update")
    public Orders updateOrder(@RequestBody Orders order) {
        return orderService.update(order);
    }

    @PostMapping("/create")
    public Orders createOrder(@RequestBody Orders order) {
        return orderService.create(order);
    }

    @GetMapping("/all")
    public List<Orders> getAllOrders() {
        return orderService.getAll();
    }

    @PatchMapping("/{orderId}/status")
    public Orders updateOrderStatus(
            @PathVariable Long orderId,
            @RequestBody OrderStatusRequest request
    ) {
        Orders order = orderService.read(orderId);
        order.setStatus(request.getStatus());
        return orderService.update(order);
    }
}
class OrderStatusRequest {
    private String status;

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}
