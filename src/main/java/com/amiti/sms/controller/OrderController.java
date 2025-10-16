package com.amiti.sms.controller;

import com.amiti.sms.entity.Order;
import com.amiti.sms.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    @Autowired
    private OrderRepository orderRepository;

    @PostMapping
    public Order placeOrder(@RequestBody Order order){
        order.setStatus("Pending");
        order.setCreatedAt(LocalDateTime.now());
        return orderRepository.save(order);
    }

    @GetMapping("/customer/{id}")
    public List<Order> getCustomerOrders(@PathVariable Long id){
        return orderRepository.findByCustomerId(id);
    }
}
