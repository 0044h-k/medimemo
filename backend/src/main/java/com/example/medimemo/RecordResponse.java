package com.example.medimemo.dto;

import java.time.LocalDate;

public record RecordResponse(
        Long id,
        LocalDate recordDate,
        boolean takenMorning,
        boolean takenNoon,
        boolean takenEvening,
        boolean takenBedtime,
        String memo
) {
}