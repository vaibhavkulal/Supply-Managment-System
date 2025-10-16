package com.amiti.sms.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(
        name = "salaries",
        uniqueConstraints = {
                @UniqueConstraint(columnNames = {"employee_id"})
        }
)
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Salary {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "employee_id", nullable = false)
    private User employee;

    private String position;

    private double salaryAmount;
}
