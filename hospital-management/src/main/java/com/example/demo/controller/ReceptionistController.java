package com.example.demo.controller;

import com.example.demo.model.*;
import com.example.demo.repository.*;

import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;
import java.util.HashMap;


@RestController
@CrossOrigin
@RequestMapping("/reception")
public class ReceptionistController {

    private final ReceptionistRepository rRepo;
    private final PatientRepository pRepo;
    private final AppointmentRepository aRepo;
    private final DoctorRepository dRepo;
    private final BillRepository bRepo;

    public ReceptionistController(
            ReceptionistRepository rRepo,
            PatientRepository pRepo,
            AppointmentRepository aRepo,
            DoctorRepository dRepo,
            BillRepository bRepo) {
        this.rRepo = rRepo;
        this.pRepo = pRepo;
        this.aRepo = aRepo;
        this.dRepo = dRepo;
        this.bRepo = bRepo;
    }

    // 🔐 LOGIN
    @PostMapping("/login")
    public String login(@RequestBody Receptionist r) {
        Receptionist db = rRepo.findByUsername(r.getUsername());
        return (db != null && db.getPassword().equals(r.getPassword()))
                ? "SUCCESS" : "FAIL";
    }

    // 🧑‍⚕️ REGISTER PATIENT
    @PostMapping("/patient")
    public Patient register(@RequestBody Patient p) {

        // 🔎 check existing patient by phone
        Patient existing = pRepo.findByPhone(p.getPhone());

        if (existing != null) {
            throw new RuntimeException("Patient already registered");
        }

        // 🔐 generate password only for new patient
        String generatedPassword = "P" + (int)(Math.random() * 10000);
        p.setPassword(generatedPassword);

        return pRepo.save(p);
    }


    // 📋 VIEW DOCTOR AVAILABILITY
    @GetMapping("/doctors")
    public List<Doctor> doctors() {
        return dRepo.findAll();
    }

    // ✅ ACCEPT APPOINTMENT (LIMIT = 5)
    // Receptionist accepts or rejects appointment request
    @PutMapping("/appointment/{appointmentId}/process")
    public Appointment processAppointment(
            @PathVariable Long appointmentId,
            @RequestParam boolean accept) {

        Appointment a = aRepo.findByAppointmentId(appointmentId)
                .orElseThrow(() -> new RuntimeException("Appointment not found"));

        if (accept) {
            // Count accepted appointments for this doctor
            long count = aRepo.findByDoctorId(a.getDoctorId())
                    .stream()
                    .filter(x -> "ACCEPTED".equals(x.getStatus()))
                    .count();

            if (count >= 5) {
                a.setStatus("REJECTED");
            } else {
                a.setStatus("ACCEPTED");
            }
        } else {
            a.setStatus("REJECTED");
        }

        return aRepo.save(a);
    }

    // View all REQUESTED appointments
    @GetMapping("/appointments/requested")
    public List<Map<String, Object>> requestedAppointments() {

        List<Appointment> requested = aRepo.findByStatus("REQUESTED");

        return requested.stream().map(a -> {

            long acceptedCount =
                    aRepo.countByDoctorIdAndStatus(a.getDoctorId(), "ACCEPTED");

            Map<String, Object> map = new HashMap<>();
            map.put("appointment", a);
            map.put("acceptedCount", acceptedCount);

            return map;
        }).toList();
    }




    // 💵 GENERATE BILL
    @PostMapping("/bill")
    public Bill bill(@RequestBody Bill b) {
        b.setStatus("UNPAID");
        return bRepo.save(b);
    }

    // 💳 UPDATE PAYMENT
    @PutMapping("/bill/pay/{billId}")
    public Bill pay(@PathVariable Long billId) {
        Bill b = bRepo.findById(billId).orElseThrow();
        b.setStatus("PAID");
        return bRepo.save(b);
    }


}
