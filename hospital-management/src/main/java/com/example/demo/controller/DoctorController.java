package com.example.demo.controller;

import com.example.demo.model.Doctor;
import com.example.demo.repository.DoctorRepository;

import org.springframework.web.bind.annotation.*;

import java.util.List;   // ✅ ADD THIS

@RestController
@CrossOrigin
@RequestMapping("/doctor")
public class DoctorController {

    private final DoctorRepository repo;

    public DoctorController(DoctorRepository repo) {
        this.repo = repo;
    }

    @PostMapping("/login")
    public String login(@RequestBody Doctor d) {

        Doctor doc = repo.findById(d.getDoctorId()).orElse(null);

        return (doc != null && doc.getPassword().equals(d.getPassword()))
                ? "SUCCESS"
                : "FAIL";
    }

    // ✅ GET ALL DOCTORS (For Booking)
    @GetMapping("/all")
    public List<Doctor> getAllDoctors() {
        return repo.findAll();
    }
}
