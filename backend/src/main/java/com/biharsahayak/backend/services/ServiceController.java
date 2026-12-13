package com.biharsahayak.backend.services;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/v1/services")
public class ServiceController {
    private final ServiceCatalog catalog;

    public ServiceController(ServiceCatalog catalog) { this.catalog = catalog; }

    @GetMapping
    public List<ServiceInfo> list() { return catalog.all(); }

    @GetMapping("/{slug}")
    public ServiceInfo get(@PathVariable String slug) {
        return catalog.bySlug(slug).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Service not found"));
    }
}
