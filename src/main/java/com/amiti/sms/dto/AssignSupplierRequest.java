package com.amiti.sms.dto;

import lombok.Data;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;
@Getter
@Setter
@Data
public class AssignSupplierRequest {
    private Long supplierId;
    private LocalDateTime deliveryDate; // add this

    // getters and setters
}
