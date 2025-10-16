package com.amiti.sms.repository;

import com.amiti.sms.entity.Delivery;
import com.amiti.sms.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface DeliveryRepository extends JpaRepository<Delivery, Long> {

    // Fetch deliveries by supplier object
    List<Delivery> findBySupplier(User supplier);

    // Fetch deliveries by supplier object and status
    List<Delivery> findBySupplierAndStatus(User supplier, String status);

    // Fetch deliveries directly by supplier username and status
    List<Delivery> findBySupplier_UsernameAndStatus(String username, String status);
}
