package com.example.medimemo.service;

import com.example.medimemo.dto.RecordRequest;
import com.example.medimemo.dto.RecordResponse;
import com.example.medimemo.entity.HealthRecord;
import com.example.medimemo.entity.User;
import com.example.medimemo.repository.HealthRecordRepository;
import com.example.medimemo.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.security.core.context.SecurityContextHolder;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Service
public class RecordService {

    private final HealthRecordRepository recordRepository;
    private final UserRepository userRepository;

    public RecordService(HealthRecordRepository recordRepository, UserRepository userRepository) {
        this.recordRepository = recordRepository;
        this.userRepository = userRepository;
    }

    private User currentUser() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByUsername(username).orElseThrow();
    }

    public RecordResponse findByDate(LocalDate date) {
        User user = currentUser();
        return recordRepository.findByUserIdAndRecordDate(user.getId(), date)
                .map(this::toResponse)
                .orElse(new RecordResponse(null, date, false, false, false, false, ""));
    }

    public RecordResponse save(RecordRequest request) {
        User user = currentUser();
        HealthRecord record = recordRepository
                .findByUserIdAndRecordDate(user.getId(), request.recordDate())
                .orElseGet(() -> {
                    HealthRecord created = new HealthRecord();
                    created.setUser(user);
                    created.setRecordDate(request.recordDate());
                    created.setCreatedAt(LocalDateTime.now());
                    return created;
                });
        record.setTakenMorning(request.takenMorning());
        record.setTakenNoon(request.takenNoon());
        record.setTakenEvening(request.takenEvening());
        record.setTakenBedtime(request.takenBedtime());
        record.setMemo(request.memo());
        record.setUpdatedAt(LocalDateTime.now());
        return toResponse(recordRepository.save(record));
    }

    public void delete(Long id) {
        User user = currentUser();
        HealthRecord record = recordRepository.findByIdAndUserId(id, user.getId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
        recordRepository.delete(record);
    }

    private RecordResponse toResponse(HealthRecord record) {
        return new RecordResponse(
                record.getId(),
                record.getRecordDate(),
                record.isTakenMorning(),
                record.isTakenNoon(),
                record.isTakenEvening(),
                record.isTakenBedtime(),
                record.getMemo()
        );
    }
}