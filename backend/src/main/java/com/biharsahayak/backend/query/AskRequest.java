package com.biharsahayak.backend.query;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record AskRequest(
        @NotBlank(message = "Please describe your problem.")
        @Size(max = 1000, message = "Your question must be 1000 characters or fewer.")
        String question,

        @NotBlank(message = "Please select a language.")
        String language,

        @NotBlank(message = "District is required.")
        String district,

        String block
) {
}
