package campusswap.service;

import campusswap.domain.Orders;

import java.util.List;

public interface IOrderService extends IService<Orders, Long> {
    Orders placeOrder(Long userId);
    List<Orders> getOrdersByUser(Long userId);
    List<Orders> getAll();
}
