package com.example.medimemo.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;

public record RecordRequest(
        @NotNull LocalDate recordDate,
        boolean takenMorning,
        boolean takenNoon,
        boolean takenEvening,
        boolean takenBedtime,
        @Size(max = 255) String memo
) {
}