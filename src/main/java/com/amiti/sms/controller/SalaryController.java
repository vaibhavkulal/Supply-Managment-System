package com.amiti.sms.controller;

import com.amiti.sms.entity.Salary;
import com.amiti.sms.repository.SalaryRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/salaries")
@CrossOrigin(origins = "http://localhost:3333") // allow Stencil frontend
public class SalaryController {

    private final SalaryRepository salaryRepository;

    public SalaryController(SalaryRepository salaryRepository) {
        this.salaryRepository = salaryRepository;
    }

    // Get all salaries
    @GetMapping
    public List<Salary> getAllSalaries() {
        return salaryRepository.findAll();
    }

    // Update a salary
    @PutMapping("/{id}")
    public ResponseEntity<Salary> updateSalary(@PathVariable Long id, @RequestBody Salary updatedSalary) {
        Optional<Salary> optionalSalary = salaryRepository.findById(id);

        if (!optionalSalary.isPresent()) {
            return ResponseEntity.notFound().build();
        }

        Salary salary = optionalSalary.get();
        salary.setPosition(updatedSalary.getPosition());
        salary.setSalaryAmount(updatedSalary.getSalaryAmount());

        Salary savedSalary = salaryRepository.save(salary);
        return ResponseEntity.ok(savedSalary);
    }
}
