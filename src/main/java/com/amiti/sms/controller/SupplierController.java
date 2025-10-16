package com.amiti.sms.controller;

import com.amiti.sms.entity.Delivery;
import com.amiti.sms.entity.User;
import com.amiti.sms.repository.DeliveryRepository;
import com.amiti.sms.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/suppliers")
@CrossOrigin(origins = "http://localhost:3333")
public class SupplierController {

    private final UserRepository userRepository;
    @Autowired
    private DeliveryRepository deliveryRepo;

    public SupplierController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @GetMapping
    public List<Map<String, Object>> getAllSuppliers() {
        return userRepository.findByRole("SUPPLIER").stream()
                .map(u -> {
                    Map<String, Object> supplier = new HashMap<>();
                    supplier.put("id", u.getId());
                    supplier.put("name", u.getUsername());
                    supplier.put("contact", u.getContact());
                    return supplier;
                })
                .collect(Collectors.toList());
    }

    // ================= GET LOGGED-IN SUPPLIER INFO =================
    @GetMapping("/delivery-person")
    public User getLoggedInSupplier(@RequestHeader("Authorization") String authHeader) {
        String token = authHeader.substring(7); // "Bearer <username>"
        return userRepository.findByUsername(token).orElse(null);
    }

    // ================= GET DELIVERIES FOR SUPPLIER =================
    @GetMapping("/deliveries")
    public List<Delivery> getDeliveries(@RequestHeader("Authorization") String authHeader,
                                        @RequestParam(required = false) String status) {
        String token = authHeader.substring(7);
        User supplier = userRepository.findByUsername(token).orElse(null);
        if (supplier == null) return List.of();

        if (status != null) {
            return deliveryRepo.findBySupplierAndStatus(supplier, status);
        }
        return deliveryRepo.findBySupplier(supplier);
    }

}
