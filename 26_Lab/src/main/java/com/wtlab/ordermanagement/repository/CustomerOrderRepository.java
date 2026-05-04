package com.wtlab.ordermanagement.repository;

import com.wtlab.ordermanagement.model.CustomerOrder;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CustomerOrderRepository extends JpaRepository<CustomerOrder, Long> {
}
