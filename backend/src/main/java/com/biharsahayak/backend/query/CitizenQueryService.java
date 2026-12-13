package com.biharsahayak.backend.query;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class CitizenQueryService {

    private final CitizenQueryRepository repository;

    public CitizenQueryService(CitizenQueryRepository repository) {
        this.repository = repository;
    }

    @Transactional
    public AskResponse submit(AskRequest request) {
        if (!"Rohtas".equalsIgnoreCase(request.district().trim())) {
            throw new IllegalArgumentException(
                    "The initial version currently supports Rohtas district only."
            );
        }

        String language = request.language().trim().toLowerCase();
        if (!language.equals("hi") && !language.equals("en")
                && !language.equals("bho") && !language.equals("mag")) {
            throw new IllegalArgumentException(
                    "Supported languages are hi, en, bho, and mag."
            );
        }

        String block = request.block() == null || request.block().isBlank()
                ? null : request.block().trim();

        CitizenQuery saved = repository.save(new CitizenQuery(
                request.question().trim(),
                language,
                "Rohtas",
                block
        ));

        return new AskResponse(
                saved.getId(),
                saved.getStatus(),
                "Your problem has been received. Verified government-service guidance and AI assistance will be added in the next development step.",
                saved.getCreatedAt()
        );
    }
}
