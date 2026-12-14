package com.example.medimemo.entity;

import jakarta.persistence.*;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "health_records",
        uniqueConstraints = @UniqueConstraint(columnNames = {"user_id", "record_date"}))
public class HealthRecord {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(name = "record_date", nullable = false)
    private LocalDate recordDate;

    @Column(nullable = false)
    private boolean takenMorning;

    @Column(nullable = false)
    private boolean takenNoon;

    @Column(nullable = false)
    private boolean takenEvening;

    @Column(nullable = false)
    private boolean takenBedtime;

    @Column(length = 255)
    private String memo;

    @Column(nullable = false)
    private LocalDateTime createdAt;

    @Column(nullable = false)
    private LocalDateTime updatedAt;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public LocalDate getRecordDate() {
        return recordDate;
    }

    public void setRecordDate(LocalDate recordDate) {
        this.recordDate = recordDate;
    }

    public boolean isTakenMorning() {
        return takenMorning;
    }

    public void setTakenMorning(boolean takenMorning) {
        this.takenMorning = takenMorning;
    }

    public boolean isTakenNoon() {
        return takenNoon;
    }

    public void setTakenNoon(boolean takenNoon) {
        this.takenNoon = takenNoon;
    }

    public boolean isTakenEvening() {
        return takenEvening;
    }

    public void setTakenEvening(boolean takenEvening) {
        this.takenEvening = takenEvening;
    }

    public boolean isTakenBedtime() {
        return takenBedtime;
    }

    public void setTakenBedtime(boolean takenBedtime) {
        this.takenBedtime = takenBedtime;
    }

    public String getMemo() {
        return memo;
    }

    public void setMemo(String memo) {
        this.memo = memo;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
}