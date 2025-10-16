package com.amiti.sms.controller;

import com.amiti.sms.dto.AssignSupplierRequest;
import com.amiti.sms.dto.DeliveryDTO;
import com.amiti.sms.entity.Delivery;
import com.amiti.sms.entity.User;
import com.amiti.sms.repository.DeliveryRepository;
import com.amiti.sms.repository.UserRepository;
import lombok.Data;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/deliveries")
@CrossOrigin(origins = "http://localhost:3333")
@Data
public class DeliveryController {

    @Autowired
    private DeliveryRepository deliveryRepository;

    @Autowired
    private UserRepository userRepository;

    // Get all deliveries
    @GetMapping
    public List<DeliveryDTO> getAllDeliveries() {
        return deliveryRepository.findAll().stream().map(DeliveryDTO::new).collect(Collectors.toList());
    }

    // Create a new delivery
    @PostMapping
    public Delivery createDelivery(@RequestBody Delivery delivery) {
        delivery.setDeliveryDate(LocalDateTime.now());
        delivery.setStatus("Pending");
        return deliveryRepository.save(delivery);
    }

    // Update delivery status
    @PutMapping("/{id}/status")
    public ResponseEntity<Delivery> updateStatus(@PathVariable Long id, @RequestParam String status) {
        return deliveryRepository.findById(id).map(delivery -> {
            delivery.setStatus(status);
            deliveryRepository.save(delivery);
            return ResponseEntity.ok(delivery);
        }).orElseGet(() -> ResponseEntity.notFound().build());
    }

    // Assign supplier to a delivery
    @PutMapping("/{id}/assign")
    public Delivery assignSupplier(@PathVariable Long id, @RequestBody AssignSupplierRequest request) {
        Delivery delivery = deliveryRepository.findById(id).orElseThrow(() -> new RuntimeException("Delivery not found"));

        User supplier = userRepository.findById(request.getSupplierId()).orElseThrow(() -> new RuntimeException("Supplier not found"));

        delivery.setSupplier(supplier);
        delivery.setStatus("ASSIGNED");

        if (request.getDeliveryDate() != null) {
            delivery.setDeliveryDate(request.getDeliveryDate());
        }

        return deliveryRepository.save(delivery);
    }

    // Get deliveries for a supplier (optional status filter)
    @GetMapping("/supplier/{userName}")
    public List<DeliveryDTO> getDeliveriesForSupplier(@PathVariable String userName, @RequestParam(required = false) String status) {

        if (status != null) {
            // Directly fetch by username + status
            return deliveryRepository.findBySupplier_UsernameAndStatus(userName, status).stream().map(DeliveryDTO::new).collect(Collectors.toList());
        }

        // Fetch supplier by username first
        User supplier = userRepository.findByUsername(userName).orElseThrow(() -> new RuntimeException("Supplier not found"));

        return deliveryRepository.findBySupplier(supplier).stream().map(DeliveryDTO::new).collect(Collectors.toList());
    }

    // Get deliveries for a supplier by username or ID (optional status filter)
    @GetMapping("/supplier")
    public List<DeliveryDTO> getDeliveriesForSupplier(@RequestParam(required = false) String userName, @RequestParam(required = false) Long userId, @RequestParam(required = false) String status) {

        List<Delivery> deliveries;

        if (userId != null) {
            // Fetch by supplier ID
            User supplier = userRepository.findById(userId).orElseThrow(() -> new RuntimeException("Supplier not found by ID"));
            deliveries = (status != null) ? deliveryRepository.findBySupplierAndStatus(supplier, status) : deliveryRepository.findBySupplier(supplier);
        } else if (userName != null) {
            // Fetch by supplier username
            if (status != null) {
                deliveries = deliveryRepository.findBySupplier_UsernameAndStatus(userName, status);
            } else {
                User supplier = userRepository.findByUsername(userName).orElseThrow(() -> new RuntimeException("Supplier not found by username"));
                deliveries = deliveryRepository.findBySupplier(supplier);
            }
        } else {
            throw new RuntimeException("Must provide either userName or userId");
        }

        return deliveries.stream().map(DeliveryDTO::new).collect(Collectors.toList());
    }

    // DeliveryController.java
    @GetMapping("/supplier/id/{userId}")
    public List<DeliveryDTO> getDeliveriesForSupplierById(
            @PathVariable Long userId,
            @RequestParam(required = false) String status) {

        User supplier = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Supplier not found"));

        List<Delivery> deliveries = (status != null)
                ? deliveryRepository.findBySupplierAndStatus(supplier, status)
                : deliveryRepository.findBySupplier(supplier);

        return deliveries.stream().map(DeliveryDTO::new).collect(Collectors.toList());
    }

    // Update pickup & delivery for a delivery
    @PutMapping("/{id}/update-pickup-delivery")
    public ResponseEntity<Delivery> updatePickupDelivery(
            @PathVariable Long id,
            @RequestBody Map<String, String> request
    ) {
        Delivery delivery = deliveryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Delivery not found"));

        if (request.containsKey("pickup")) {
            delivery.setPickup(request.get("pickup"));
        }

        if (request.containsKey("delivery")) {
            delivery.setDelivery(request.get("delivery"));
        }

        Delivery updated = deliveryRepository.save(delivery);
        return ResponseEntity.ok(updated);
    }




}
