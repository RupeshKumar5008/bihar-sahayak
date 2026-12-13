package com.biharsahayak.backend.services;

import java.util.List;

public record ServiceInfo(
        String slug,
        String category,
        String icon,
        String title,
        String hi,
        String summary,
        String summaryHi,
        String detail,
        String detailHi,
        List<String> steps,
        List<String> stepsHi,
        String url,
        String verified
) { }
