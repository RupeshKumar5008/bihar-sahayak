package com.biharsahayak.backend.query;

import java.time.Instant;

public record AskResponse(
        Long queryId,
        String status,
        String message,
        Instant receivedAt
) {
}
