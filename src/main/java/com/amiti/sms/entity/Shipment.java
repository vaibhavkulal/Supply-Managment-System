package com.amiti.sms.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "shipments")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Shipment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String shipmentNo;           // Unique shipment number
    private String status;               // e.g., Pending, Delivered
    private int totalQuantity;           // Total items in the shipment
    private double totalWeight;          // Total weight in kg
    private String shipmentName;         // Name of the shipment
    private String receivedFromCompany;  // Company from which the shipment was received

    @ManyToOne
    @JoinColumn(name = "created_by_id")
    private User createdBy;              // User who created the shipment record

    private LocalDateTime createdAt;     // Timestamp of creation
    private long price;                  // Price of shipment
}
