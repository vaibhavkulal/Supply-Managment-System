package com.amiti.sms.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "orders")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "customer_id")
    private User customer;               // Link to User

    @ManyToOne
    @JoinColumn(name = "product_id")
    private Product product;

    private String address;
    private String contactNumber;
    private String paymentMethod;        // COD, Online
    private String status;               // Pending, In Progress, Delivered, Failed, Cancelled
    private LocalDateTime createdAt;
}
