package com.biharsahayak.backend.query;

import jakarta.validation.Valid;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/assistant")
@ConditionalOnProperty(prefix = "bihar-sahayak.query-intake", name = "enabled", havingValue = "true")
public class CitizenQueryController {

    private final CitizenQueryService service;

    public CitizenQueryController(CitizenQueryService service) {
        this.service = service;
    }

    @PostMapping("/ask")
    @ResponseStatus(HttpStatus.CREATED)
    public AskResponse ask(@Valid @RequestBody AskRequest request) {
        return service.submit(request);
    }
}
