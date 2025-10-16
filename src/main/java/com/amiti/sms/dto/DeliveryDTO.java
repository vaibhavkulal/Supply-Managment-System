package com.amiti.sms.dto;

import com.amiti.sms.entity.Delivery;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class DeliveryDTO {
    private final LocalDateTime deliveryDate;
    private Long id;
    private String status;
    private Long orderId;
    private Long supplierId;
    private String supplierName;
    private String supplierContact;

    public DeliveryDTO(Delivery delivery) {
        this.id = delivery.getId();
        this.status = delivery.getStatus();
        this.deliveryDate = delivery.getDeliveryDate();
        this.orderId = delivery.getOrder().getId();

        if (delivery.getSupplier() != null) {
            this.supplierId = delivery.getSupplier().getId();
            this.supplierName = delivery.getSupplier().getUsername();
            this.supplierContact = delivery.getSupplier().getContact();
        }
    }
}
