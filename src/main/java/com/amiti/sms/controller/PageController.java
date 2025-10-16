package com.amiti.sms.controller;

import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/pages")
@CrossOrigin(origins = "http://localhost:3333")
public class PageController {

    @GetMapping
    public List<Map<String, String>> getPages() {
        return List.of(
            Map.of("name", "Home Page"),
            Map.of("name", "Salary"),
            Map.of("name", "Receiving Management"),
            Map.of("name", "Stock Management"),
            Map.of("name", "Create Employee"),
            Map.of("name", "Delivery Management")
        );
    }
}
