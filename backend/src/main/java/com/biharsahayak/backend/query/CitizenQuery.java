package com.biharsahayak.backend.query;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "citizen_queries")
public class CitizenQuery {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 1000)
    private String question;

    @Column(nullable = false, length = 10)
    private String language;

    @Column(nullable = false, length = 100)
    private String district;

    @Column(length = 100)
    private String block;

    @Column(nullable = false, length = 30)
    private String status;

    @Column(nullable = false)
    private Instant createdAt;

    protected CitizenQuery() {
    }

    public CitizenQuery(String question, String language, String district, String block) {
        this.question = question;
        this.language = language;
        this.district = district;
        this.block = block;
        this.status = "RECEIVED";
        this.createdAt = Instant.now();
    }

    public Long getId() { return id; }
    public String getQuestion() { return question; }
    public String getLanguage() { return language; }
    public String getDistrict() { return district; }
    public String getBlock() { return block; }
    public String getStatus() { return status; }
    public Instant getCreatedAt() { return createdAt; }
}
