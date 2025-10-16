package com.amiti.sms.repository;

import com.amiti.sms.entity.Stock;
import org.springframework.data.jpa.repository.JpaRepository;

public interface StockRepository extends JpaRepository<Stock, Long> {
    boolean existsByProductId(Long productId); // ensure no duplicate product stock
}
