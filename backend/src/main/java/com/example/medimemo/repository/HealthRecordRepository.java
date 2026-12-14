package com.example.medimemo.repository;

import com.example.medimemo.entity.HealthRecord;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.Optional;

public interface HealthRecordRepository extends JpaRepository<HealthRecord, Long> {

    Optional<HealthRecord> findByUserIdAndRecordDate(Long userId, LocalDate recordDate);

    Optional<HealthRecord> findByIdAndUserId(Long id, Long userId);
}