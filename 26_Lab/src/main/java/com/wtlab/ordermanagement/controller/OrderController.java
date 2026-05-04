package com.wtlab.ordermanagement.controller;

import com.wtlab.ordermanagement.model.CustomerOrder;
import com.wtlab.ordermanagement.repository.CustomerOrderRepository;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/orders")
public class OrderController {

    private final CustomerOrderRepository orderRepository;

    public OrderController(CustomerOrderRepository orderRepository) {
        this.orderRepository = orderRepository;
    }

    @PostMapping
    public ResponseEntity<CustomerOrder> createOrder(@RequestBody CustomerOrder order) {
        prepareOrder(order);
        order.setId(null);
        return new ResponseEntity<>(orderRepository.save(order), HttpStatus.CREATED);
    }

    @GetMapping
    public List<CustomerOrder> getAllOrders() {
        return orderRepository.findAll();
    }

    @GetMapping("/{id}")
    public CustomerOrder getOrderById(@PathVariable Long id) {
        return findOrder(id);
    }

    @PutMapping("/{id}")
    public CustomerOrder updateOrder(@PathVariable Long id, @RequestBody CustomerOrder updatedOrder) {
        CustomerOrder existingOrder = findOrder(id);
        prepareOrder(updatedOrder);

        existingOrder.setCustomerName(updatedOrder.getCustomerName());
        existingOrder.setProductName(updatedOrder.getProductName());
        existingOrder.setQuantity(updatedOrder.getQuantity());
        existingOrder.setPrice(updatedOrder.getPrice());
        existingOrder.setStatus(updatedOrder.getStatus());

        return orderRepository.save(existingOrder);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteOrder(@PathVariable Long id) {
        CustomerOrder order = findOrder(id);
        orderRepository.delete(order);
        return ResponseEntity.noContent().build();
    }

    private CustomerOrder findOrder(Long id) {
        return orderRepository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Order not found"));
    }

    private void prepareOrder(CustomerOrder order) {
        if (order.getStatus() == null || order.getStatus().trim().isEmpty()) {
            order.setStatus("CREATED");
        }

        if (isBlank(order.getCustomerName())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "customerName is required");
        }

        if (isBlank(order.getProductName())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "productName is required");
        }

        if (order.getQuantity() == null || order.getQuantity() <= 0) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "quantity must be greater than 0");
        }

        if (order.getPrice() == null || order.getPrice() < 0) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "price must be 0 or greater");
        }
    }

    private boolean isBlank(String value) {
        return value == null || value.trim().isEmpty();
    }
}
